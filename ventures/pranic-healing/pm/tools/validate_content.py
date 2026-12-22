import yaml, re, glob, os, sys, datetime
import pathlib; ROOT=str(pathlib.Path(__file__).resolve().parents[2]/'site'/'src'/'content')
PAGE_IDS=['home','what-is-pranic-healing','sessions','programmes','membership','workshops','about','free-meditation','book','faq','contact','privacy','terms','disclaimer','blog','lp-stress-relief','lp-pranic-healing-online','thank-you-meditation','thank-you-download','thank-you-booking','thank-you-purchase','thank-you-contact','not-found']
OFFER_IDS=['discovery-call','intro-session','standard-session','programme-calm-sleep','programme-relationships','programme-clarity','programme-meditation','membership','workshop']
CTA_IDS=['book_discovery','book_intro','book_standard','join_meditation','get_audio','join_membership','buy_programme','workshop_enquiry','contact_submit','whatsapp','read_more']
FORM_IDS=['meditation_signup','audio_download','contact','workshop_enquiry']
IMAGE_KEYS=['healer-portrait','hero-calm','meditation-group','workshop-team','programme-calm-sleep','programme-relationships','programme-clarity','programme-meditation','og-default','lp-stress-hero','diaspora-call','session-setup']
FAQ_CATS=['general','sessions','booking-payment','programmes','membership','safety','workshops']
import json as _j
TOKENS={'HEALER_NAME','HEALER_FIRST_NAME','PRACTICE_NAME','HEALER_PHOTO','CERT_LEVEL','CERT_BODY','YEARS_PRACTICE','LANGUAGES','BASE_CITY','BUSINESS_LEGAL_NAME','BUSINESS_ADDRESS','CONTACT_EMAIL','WHATSAPP_NUMBER','DOMAIN','MCKS_ATTRIBUTION','TWIN_HEARTS_NAME','AUDIO_TITLE','NEXT_MEDITATION','YEAR'}
# keep in step with the site's founder.json (QA registers new tokens there)
try: TOKENS|=set(_j.load(open(pathlib.Path(__file__).resolve().parents[2]/'site'/'src'/'config'/'founder.json')).keys())
except Exception: pass
ROUTES={'/', '/what-is-pranic-healing/','/sessions/','/programmes/','/membership/','/workshops/','/about/','/free-meditation/','/book/','/faq/','/contact/','/privacy/','/terms/','/disclaimer/','/blog/','/programmes/calm-and-sleep/','/programmes/relationships-and-forgiveness/','/programmes/clarity-and-prosperity/','/programmes/meditation-and-spiritual-practice/','/downloads/guided-meditation.mp3'}
errs=[]; info=[]
def E(f,m): errs.append(f"{os.path.relpath(f,ROOT)}: {m}")
def load(f):
    s=open(f).read(); m=re.match(r'^---\n(.*?)\n---\n?(.*)$',s,re.S)
    if not m: E(f,'no frontmatter'); return {},''
    return yaml.safe_load(m.group(1)) or {}, m.group(2)
def S(f,d,k,mx=None,mn=None,req=True,path=''):
    v=d.get(k) if isinstance(d,dict) else None
    if v is None:
        if req: E(f,f'missing {path}{k}')
        return
    if not isinstance(v,str): E(f,f'{path}{k} not string'); return
    if mx and len(v)>mx: E(f,f'{path}{k} len {len(v)}>{mx}: {v}')
    if mn and len(v)<mn: E(f,f'{path}{k} len {len(v)}<{mn}: {v}')
def enum(f,d,k,vals,req=True,path=''):
    v=d.get(k)
    if v is None:
        if req: E(f,f'missing {path}{k}')
        return
    if v not in vals: E(f,f'{path}{k}={v} not in enum')
def cta(f,c,path,mx=32):
    if not isinstance(c,dict): E(f,f'{path} not object'); return
    S(f,c,'label',mx,path=path+'.'); S(f,c,'href',path=path+'.')
    if not re.match(r'^(/|#|https://)',c.get('href','')): E(f,f'{path}.href bad')
    enum(f,c,'cta_id',CTA_IDS,path=path+'.'); enum(f,c,'offer_id',OFFER_IDS,False,path+'.')
    h=c.get('href','')
    if h.startswith('/') and h.split('#')[0].split('?')[0] not in ROUTES: E(f,f'{path}.href unresolved {h}')
def tokens(f,text,fm):
    for t in re.findall(r'\{\{([^}]+)\}\}',text):
        if t.startswith('PRICE:'):
            p=t.split(':')
            if p[1] not in OFFER_IDS or (len(p)>2 and p[2]!='per_session'): E(f,f'bad price token {t}')
        elif t not in TOKENS: E(f,f'unknown token {t}')
    if ('{{MCKS_ATTRIBUTION}}' in text or '{{TWIN_HEARTS_NAME}}' in text) and not fm.get('founder_confirm'): E(f,'MCKS/TWIN token without founder_confirm')
def links(f,body):
    for l in re.findall(r'\]\(([^)]+)\)',body):
        if l.startswith('/') and l.split('#')[0] not in ROUTES: E(f,f'md link unresolved {l}')
        if not l.startswith('/'): E(f,f'non-root link {l}')
    if re.search(r'^#\s',body,re.M) or re.search(r'^#{4,}',body,re.M): E(f,'heading level not ## / ###')
    if re.search(r'<[a-zA-Z]',body): E(f,'raw HTML')
item_ok=lambda f,it,p:(S(f,it,'title',40,path=p),S(f,it,'body',220,path=p))
def block(f,b,i):
    p=f'blocks[{i}].'; t=b.get('type')
    if t=='text': S(f,b,'heading',70,req=False,path=p); S(f,b,'body',2000,path=p)
    elif t=='outcomes':
        S(f,b,'heading',70,path=p); its=b.get('items',[])
        if not 2<=len(its)<=6: E(f,p+'items count')
        for j,it in enumerate(its): item_ok(f,it,p+f'items[{j}].'); enum(f,it,'icon',['calm','sleep','heart','clarity','spirit','shield'],False,p)
    elif t=='steps':
        S(f,b,'heading',70,path=p); its=b.get('items',[])
        if not 2<=len(its)<=5: E(f,p+'items count')
        for j,it in enumerate(its): item_ok(f,it,p+f'items[{j}].')
    elif t=='offers':
        S(f,b,'heading',70,path=p); S(f,b,'intro',240,req=False,path=p)
        ids=b.get('offer_ids',[]); 
        if not ids or any(x not in OFFER_IDS for x in ids): E(f,p+'offer_ids bad')
    elif t=='faq':
        S(f,b,'heading',70,path=p); enum(f,b,'category',FAQ_CATS,False,p)
        for x in b.get('faq_ids',[]) or []:
            if not os.path.exists(f'{ROOT}/faqs/{x}.md'): E(f,p+f'faq id {x} missing')
    elif t=='lead_form':
        enum(f,b,'form_id',FORM_IDS,path=p); S(f,b,'heading',70,path=p); S(f,b,'body',300,req=False,path=p); S(f,b,'submit_label',28,path=p)
    elif t=='next_event': S(f,b,'heading',70,path=p); S(f,b,'body',300,req=False,path=p)
    elif t=='booking_embed': enum(f,b,'offer_id',['discovery-call','intro-session','standard-session'],path=p)
    elif t=='healer': S(f,b,'heading',70,path=p); S(f,b,'body',1200,path=p)
    elif t=='testimonials': S(f,b,'heading',70,path=p)
    elif t=='cta': S(f,b,'heading',70,path=p); S(f,b,'body',300,req=False,path=p); cta(f,b.get('cta'),p+'cta')
    elif t=='disclaimer_note': pass
    elif t=='trust_strip': enum(f,b,'variant',['default','diaspora','programme','membership','workshop'],False,p)
    elif t=='infographic':
        enum(f,b,'key',['session-steps','programme-journey','four-outcomes','time-zones','after-you-book','offer-ladder','programme-value'],path=p)
        S(f,b,'heading',70,path=p); S(f,b,'caption',240,req=False,path=p); enum(f,b,'variant',['full','compact','programme'],False,p)
        if 'cta' in b: cta(f,b['cta'],p+'cta',60)
    elif t=='split':
        S(f,b,'heading',70,path=p); S(f,b,'body',600,req=False,path=p); enum(f,b,'image',IMAGE_KEYS,path=p); enum(f,b,'side',['left','right'],False,p)
        if len(b.get('bullets',[]) or [])>5: E(f,p+'bullets count')
        if 'cta' in b: cta(f,b['cta'],p+'cta')
        if 'link' in b: cta(f,b['link'],p+'link',60)
    else: E(f,p+f'unknown type {t}')
# pages
files=sorted(glob.glob(f'{ROOT}/pages/*.md')); ids=[os.path.basename(x)[:-3] for x in files]
if sorted(ids)!=sorted(PAGE_IDS): E(ROOT+'/pages','page set mismatch: missing %s extra %s'%(set(PAGE_IDS)-set(ids),set(ids)-set(PAGE_IDS)))
for f in files:
    d,body=load(f); raw=open(f).read(); tokens(f,raw,d); links(f,body)
    enum(f,d,'template',['standard','landing','legal','thank-you'])
    s=d.get('seo',{}); S(f,s,'title',60,20,path='seo.'); S(f,s,'description',155,70,path='seo.'); enum(f,s,'og_image',IMAGE_KEYS,False,'seo.')
    h=d.get('hero',{}); S(f,h,'eyebrow',40,req=False,path='hero.'); S(f,h,'h1',70,path='hero.'); S(f,h,'subhead',240,path='hero.')
    enum(f,h,'image',IMAGE_KEYS,False,'hero.'); S(f,h,'trust_line',120,req=False,path='hero.')
    S(f,h,'risk_line',120,req=False,path='hero.')
    for k in ('primary_cta','secondary_cta','secondary_link'):
        if k in h: cta(f,h[k],'hero.'+k,60 if k=='secondary_link' else 32)
    for i,b in enumerate(d.get('blocks',[])): block(f,b,i)
    S(f,d,'summary',300,req=False)
    if d.get('template')=='legal' and not d.get('updated'): E(f,'legal without updated')
    if not isinstance(d.get('founder_confirm',[]),list): E(f,'founder_confirm not list')
    types=[b['type'] for b in d.get('blocks',[])]
    if d.get('template')=='landing':
        pc=h.get('primary_cta',{}); n=1+sum(1 for b in d['blocks'] if b['type']=='cta' and b['cta'].get('cta_id')==pc.get('cta_id'))
        info.append(f"{os.path.basename(f)}: primary CTA {pc.get('cta_id')} x{n}; h1='{h['h1']}'")
    wc=len(re.sub(r'\{\{[^}]+\}\}','X',body).split())+sum(len(str(b).split()) for b in d.get('blocks',[]))
    info.append(f"{os.path.basename(f)}: words~{wc} disclaimer_note={'disclaimer_note' in types}")
# offers
files=sorted(glob.glob(f'{ROOT}/offers/*.md')); ids=[os.path.basename(x)[:-3] for x in files]
if sorted(ids)!=sorted(OFFER_IDS): E(ROOT+'/offers','offer set mismatch')
for f in files:
    d,body=load(f); tokens(f,open(f).read(),d); links(f,body)
    S(f,d,'name',50); enum(f,d,'kind',['call','session','programme','membership','workshop']); enum(f,d,'track',['calm-sleep','relationships','clarity','meditation'],False)
    S(f,d,'summary',200); S(f,d,'duration',40); enum(f,d,'format',['video','distance','video-or-distance','group-online','online-workshop'])
    inc=d.get('includes',[]); 
    if not 2<=len(inc)<=8: E(f,'includes count')
    for x in inc: 
        if len(x)>90: E(f,f'include too long {x}')
    oc=d.get('outcomes',[]) or []
    if len(oc)>6: E(f,'outcomes count')
    for x in oc:
        if len(x)>90: E(f,f'outcome too long {x}')
    S(f,d,'who_for',240); S(f,d,'cta_label',32)
    if not isinstance(d.get('order'),int): E(f,'order int')
    enum(f,d,'image',IMAGE_KEYS,False)
    if d.get('slug') and not re.match(r'^[a-z0-9-]+$',d['slug']): E(f,'slug')
    if 'seo' in d: S(f,d['seo'],'title',60,20,path='seo.'); S(f,d['seo'],'description',155,70,path='seo.')
    if d.get('kind')=='programme' and not (d.get('slug') and d.get('track') and d.get('seo')): E(f,'programme needs slug/track/seo')
    info.append(f"{os.path.basename(f)}: body words {len(body.split())}")
# faqs
files=sorted(glob.glob(f'{ROOT}/faqs/*.md')); cats=set()
for f in files:
    d,body=load(f); tokens(f,open(f).read(),d); links(f,body)
    S(f,d,'question',120); enum(f,d,'category',FAQ_CATS); cats.add(d.get('category'))
    if not isinstance(d.get('order'),int): E(f,'order')
    wc=len(body.split())
    if wc>120: E(f,f'answer {wc} words')
    if re.search(r'^#',body,re.M): E(f,'heading in faq')
info.append(f"FAQs: {len(files)}; categories {sorted(cats)} missing {set(FAQ_CATS)-cats}")
# events
for f in sorted(glob.glob(f'{ROOT}/events/*.md')):
    d,body=load(f); tokens(f,open(f).read(),d); links(f,body)
    if not re.match(r'^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$',os.path.basename(f)): E(f,'filename')
    S(f,d,'title',70); enum(f,d,'kind',['free-meditation','member-session','public-workshop'])
    if not re.match(r'^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?\+05:30$',str(d.get('start',''))): E(f,'start')
    if not (isinstance(d.get('duration_min'),int) and 15<=d['duration_min']<=240): E(f,'duration')
    S(f,d,'summary',200); enum(f,d,'status',['scheduled','cancelled'],False)
    if not d.get('founder_confirm'): E(f,'no founder_confirm')
print('\n'.join(info)); print('ERRORS:',len(errs)); print('\n'.join(errs))
