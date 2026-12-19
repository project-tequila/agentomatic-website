#!/usr/bin/env python3
"""Post directly to an Instagram account and/or Facebook Page via the Graph API.
Kinds (auto-detected from --media): text (no media; FB only, IG can't post text), one video -> Reel,
one image -> photo post, 2-10 images -> carousel (IG) / multi-photo post (FB).
Usage: meta_post.py --token-file PATH --caption-file FILE [--media F1 F2 ...] [--ig-id ID] [--page-id ID] [--dry-run]
Local images reach IG by first uploading them unpublished to the FB Page and reusing Meta's own image URL (no outside host).
The token is read from the file and never printed."""
import argparse,os,sys,time,re,requests
a=argparse.ArgumentParser()
a.add_argument('--token-file',required=True);a.add_argument('--caption-file',required=True);a.add_argument('--media',nargs='*',default=[])
a.add_argument('--ig-id');a.add_argument('--page-id');a.add_argument('--dry-run',action='store_true');a.add_argument('--api',default='v21.0')
x=a.parse_args()
if not(x.ig_id or x.page_id): sys.exit('give --ig-id and/or --page-id')
for f in [x.token_file,x.caption_file]+x.media:
  if not os.path.isfile(f): sys.exit(f'missing file: {f}')
T=open(x.token_file).read().strip(); G=f'https://graph.facebook.com/{x.api}'; CAP=open(x.caption_file).read().strip()
VID=('.mp4','.mov','.m4v'); IMG=('.jpg','.jpeg','.png','.webp')
vids=[m for m in x.media if m.lower().endswith(VID)]; imgs=[m for m in x.media if m.lower().endswith(IMG)]
if len(vids)+len(imgs)!=len(x.media): sys.exit('unsupported file type')
if not x.media: kind='text'
elif len(vids)==1 and not imgs: kind='reel'
elif vids: sys.exit('mixing videos into a carousel is not supported; post one video as a reel')
elif len(imgs)==1: kind='image'
elif len(imgs)<=10: kind='carousel'
else: sys.exit('max 10 images')
print('Kind:',kind,'| files:',len(x.media))
def chk(r):
  try: j=r.json()
  except Exception: sys.exit(f'HTTP {r.status_code}')
  if isinstance(j,dict) and 'error' in j: sys.exit(f"API error {r.status_code}: {re.sub(r'EAA[A-Za-z0-9]+','***',j['error'].get('message',''))}")
  return j
ig=x.ig_id
if kind=='text' and ig: print('Instagram skipped: IG cannot publish text-only posts.'); ig=None
if ig:
  last=chk(requests.get(f'{G}/{ig}/media',params={'fields':'caption,permalink,timestamp','limit':1,'access_token':T}))['data']
  if last: print('IG latest:',last[0]['permalink'],last[0]['timestamp'],'| same caption:',(last[0].get('caption') or '').strip()==CAP)
PT=None
if x.page_id or (ig and imgs):
  if not x.page_id: sys.exit('images to IG need --page-id too (used as the image host)')
  pt=chk(requests.get(f'{G}/{x.page_id}',params={'fields':'access_token,name','access_token':T})); print('Page:',pt['name']); PT=pt['access_token']
if x.dry_run: sys.exit(0)
def unpub_photo(p):
  with open(p,'rb') as f: j=chk(requests.post(f'{G}/{x.page_id}/photos',data={'published':'false','access_token':PT},files={'source':f}))
  return j['id']
def photo_url(pid): return chk(requests.get(f'{G}/{pid}',params={'fields':'images','access_token':PT}))['images'][0]['source']
def wait(cid):
  for _ in range(120):
    s=chk(requests.get(f'{G}/{cid}',params={'fields':'status_code','access_token':T}))
    if s.get('status_code') in('FINISHED','ERROR','EXPIRED'): break
    time.sleep(5)
  if s.get('status_code')!='FINISHED': sys.exit(f'IG processing failed: {s}')
def publish(cid):
  m=chk(requests.post(f'{G}/{ig}/media_publish',data={'creation_id':cid,'access_token':T}))
  p=chk(requests.get(f"{G}/{m['id']}",params={'fields':'permalink,timestamp','access_token':T})); print('IG POSTED:',p['permalink'],p['timestamp'])
pids=[unpub_photo(p) for p in imgs] if imgs and PT else []
if ig:
  if kind=='reel':
    v=vids[0]; c=chk(requests.post(f'{G}/{ig}/media',data={'media_type':'REELS','upload_type':'resumable','caption':CAP,'share_to_feed':'true','access_token':T}))
    with open(v,'rb') as f: print('IG upload',requests.post(c['uri'],headers={'Authorization':'OAuth '+T,'offset':'0','file_size':str(os.path.getsize(v))},data=f).status_code)
    wait(c['id']); publish(c['id'])
  elif kind=='image':
    c=chk(requests.post(f'{G}/{ig}/media',data={'image_url':photo_url(pids[0]),'caption':CAP,'access_token':T})); wait(c['id']); publish(c['id'])
  else:
    kids=[]
    for pid in pids:
      c=chk(requests.post(f'{G}/{ig}/media',data={'image_url':photo_url(pid),'is_carousel_item':'true','access_token':T})); wait(c['id']); kids.append(c['id'])
    c=chk(requests.post(f'{G}/{ig}/media',data={'media_type':'CAROUSEL','children':','.join(kids),'caption':CAP,'access_token':T})); wait(c['id']); publish(c['id'])
if x.page_id:
  if kind=='text':
    j=chk(requests.post(f'{G}/{x.page_id}/feed',data={'message':CAP,'access_token':PT})); print('FB POSTED: https://www.facebook.com/'+j['id'])
  elif kind=='reel':
    v=vids[0]; vid=chk(requests.post(f'{G}/{x.page_id}/video_reels',data={'upload_phase':'start','access_token':PT}))['video_id']
    with open(v,'rb') as f: print('FB upload',requests.post(f'https://rupload.facebook.com/video-upload/{x.api}/{vid}',headers={'Authorization':'OAuth '+PT,'offset':'0','file_size':str(os.path.getsize(v))},data=f).status_code)
    chk(requests.post(f'{G}/{x.page_id}/video_reels',data={'upload_phase':'finish','video_id':vid,'video_state':'PUBLISHED','description':CAP,'access_token':PT}))
    print('FB POSTED: https://www.facebook.com/reel/'+vid)
  else:
    d={'message':CAP,'access_token':PT}
    for i,pid in enumerate(pids): d[f'attached_media[{i}]']='{"media_fbid":"%s"}'%pid
    j=chk(requests.post(f'{G}/{x.page_id}/feed',data=d)); print('FB POSTED: https://www.facebook.com/'+j['id'])
