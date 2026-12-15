"""Native Rive animation rigs: isolated illustration parts plus a full iPhone NFC tutorial."""
from pathlib import Path
import subprocess, shutil, math
from xml.sax.saxutils import escape
ROOT=Path(__file__).resolve().parents[2]
CLI=Path.home()/'.rive/bin/rive'
OUT=ROOT/'animations/ekyc-champagne'
PUBLIC=ROOT/'public/driver-care/activation'

def keys(ident,values,ease=True):
    out=[f'<KeyedObject objectId="0:{ident}">']
    for prop,vs in values.items():
        out.append(f'<KeyedProperty propertyKey="{prop}">')
        for frame,value in vs:
            out.append(f'<KeyFrameDouble frame="{frame}" value="{value}" interpolationType="{ "cubic" if ease else "linear"}">')
            if ease:out.append('<CubicEaseInterpolator x1="0.4" y1="0" x2="0.2" y2="1"/>')
            out.append('</KeyFrameDouble>')
        out.append('</KeyedProperty>')
    return ''.join(out)+'</KeyedObject>'

def state(animation=30):
    return f'<StateMachine name="Graphic" id="0:7"><StateMachineLayer name="Authored choreography"><AnyState/><ExitState/><EntryState><StateTransition stateToId="0:12"/></EntryState><AnimationState id="0:12" animationId="0:{animation}" reset="true"/></StateMachineLayer></StateMachine>'

def build(name,body,anim,w=512,h=512,assets=''):
    dest=OUT/name;dest.mkdir(parents=True,exist_ok=True)
    xml=f'<Rive version="1" kind="fragment"><Artboard name="Hero" id="0:2" width="{w}" height="{h}" styleId="0:5" defaultStateMachineId="0:7"><LayoutComponentStyle name="Stage" id="0:5"/>{body}{state()}<LinearAnimation name="Choreography" id="0:30" fps="60" duration="{1260 if name=="nfc-guide" else 360}" loopValue="loop">{anim}</LinearAnimation></Artboard>{assets}</Rive>'
    (dest/'scene.rml').write_text(xml)
    (dest/'rive.yaml').write_text(f'name: {name}\nlogs:\n  file: build/rive.log\n  problems: build/problems.log\n')
    for args in [[str(CLI),str(dest),'--verify','--format=json'],[str(CLI),'inspect',str(dest),'--summary']]:
        result=subprocess.run(args,capture_output=True,text=True)
        if result.returncode: print(result.stdout,result.stderr);raise SystemExit(result.returncode)
    print('BUILT',name,flush=True)
    return dest

# Every illustration has independent parts and task-specific motion, not a moving flat image.
# The unchanged original texture is clipped into rigged pieces inside Rive.
parts={
 'identity':[(100,'Card',[(93,76),(452,148),(467,476),(80,363)],{14:[(0,10),(45,0),(150,0),(260,0),(330,10),(360,10)],15:[(0,-.055),(55,0),(260,0),(330,-.055),(360,-.055)]}),(110,'Top capture bracket',[(40,14),(190,14),(190,145),(40,160)],{13:[(0,-26),(60,0),(260,0),(330,-26),(360,-26)],14:[(0,-20),(60,0),(260,0),(330,-20),(360,-20)]}),(120,'Bottom capture bracket',[(350,350),(500,350),(500,505),(350,505)],{13:[(0,26),(60,0),(260,0),(330,26),(360,26)],14:[(0,20),(60,0),(260,0),(330,20),(360,20)]})],
 'face':[(100,'Face',[(145,58),(405,58),(405,355),(128,355)],{15:[(0,-.025),(80,.035),(165,-.035),(250,0),(360,-.025)],13:[(0,-3),(80,5),(165,-5),(250,0),(360,-3)]}),(130,'Shoulders',[(80,350),(405,350),(405,495),(80,495)],{}),(110,'Top face bracket',[(65,15),(230,15),(230,180),(65,180)],{13:[(0,-18),(55,0),(280,0),(360,-18)],14:[(0,-14),(55,0),(280,0),(360,-14)]}),(120,'Bottom face bracket',[(350,270),(485,270),(485,430),(350,430)],{13:[(0,18),(55,0),(280,0),(360,18)],14:[(0,14),(55,0),(280,0),(360,14)]})],
 'nfc':[(100,'iPhone',[(38,26),(235,26),(317,238),(228,305),(242,452),(168,497),(38,295)],{15:[(0,-.025),(80,0),(260,0),(360,-.025)]}),(110,'Identity card',[(245,230),(510,230),(510,480),(245,480)],{13:[(0,42),(80,0),(120,-16),(155,4),(190,-7),(240,-7),(310,42),(360,42)],14:[(0,32),(80,-14),(120,-30),(155,-26),(190,-30),(240,-30),(310,32),(360,32)],15:[(0,.1),(80,0),(240,0),(310,.1),(360,.1)]}),(120,'NFC radio waves',[(255,100),(400,100),(400,258),(255,258)],{18:[(0,0),(65,0),(85,1),(110,.25),(135,1),(160,.25),(185,1),(225,1),(265,0),(360,0)],16:[(0,.8),(65,.8),(110,1),(160,1.1),(225,1),(265,.8),(360,.8)]})]
}
for name,rig in parts.items():
    body='';anim=''
    for ident,label,polygon,motion in rig:
        pts=''.join(f'<StraightVertex x="{x}" y="{y}"/>' for x,y in polygon)
        body+=f'<Node name="{label}" id="0:{ident}"><Image name="{label} material" assetId="0:900" x="256" y="256" scaleX="{512/768}" scaleY="{512/768}"><ClippingShape sourceId="0:{ident+1}"/></Image><Shape name="{label} mask" id="0:{ident+1}"><PointsPath isClosed="true">{pts}</PointsPath></Shape></Node>'
        if motion:anim+=keys(ident,motion)
    # Task scan is separately keyed and clipped to the principal surface.
    body=f'<Shape name="Read sweep" id="0:500" y="120" opacity="0"><Rectangle width="380" height="18" x="256"/><Fill><LinearGradient startX="0" startY="-9" endX="0" endY="9"><GradientStop colorValue="00F7E6C8" position="0"/><GradientStop colorValue="99F7E6C8" position="0.5"/><GradientStop colorValue="00F7E6C8" position="1"/></LinearGradient></Fill><ClippingShape sourceId="0:101"/></Shape>'+body
    anim+=keys(500,{14:[(0,100),(75,100),(230,435),(275,435),(360,100)],18:[(0,0),(75,0),(95,.6),(220,.6),(245,0),(360,0)]})
    assets=f'<ImageAsset name="Original champagne material" id="0:900" file="../../../public/driver-care/activation/graphics-library-v4/{name}.png" exportTypeValue="embedded"/>'
    build(name,body,anim,assets=assets)

# Fully authored tutorial: independently articulated phone, case, card, chip, waves and reflections.
# Draw order in RML is front-to-back.
METAL=[('fffaf0',0),('8c7350',.12),('ead7b7',.24),('fffcf6',.39),('b29870',.52),('f8e8cc',.67),('786246',.85),('e7d4b4',1)]
SATIN=[('f9f3e9',0),('e9ddc9',.24),('c4b394',.52),('f5ebda',.76),('d2c09f',1)]
def gradient(stops,w,h):
    return f'<LinearGradient startX="{-w/2}" startY="{-h/2}" endX="{w/2}" endY="{h/2}">'+''.join(f'<GradientStop colorValue="FF{c.upper()}" position="{pos}"/>' for c,pos in stops)+'</LinearGradient>'
def shape(name,x,y,w,h,r=0,color=None,metal=False,ellipse=False,ident=None,opacity=1,stroke=None):
    geo=f'<Ellipse width="{w}" height="{h}"/>' if ellipse else f'<Rectangle width="{w}" height="{h}" cornerRadiusTL="{r}"/>'
    paint=gradient(METAL if metal else SATIN,w,h) if color is None else f'<SolidColor colorValue="{color}"/>'
    return f'<Shape name="{name}" x="{x}" y="{y}" opacity="{opacity}"'+(f' id="0:{ident}"' if ident else '')+'>'+geo+f'<Fill>{paint}</Fill>'+(f'<Stroke thickness="{stroke[0]}"><SolidColor colorValue="{stroke[1]}"/></Stroke>' if stroke else '')+'</Shape>'
def node(name,id,body,x=0,y=0,rotation=0,opacity=1):return f'<Node name="{name}" id="0:{id}" x="{x}" y="{y}" rotation="{rotation}" opacity="{opacity}">{body}</Node>'
def path(name,pts,color,width=2,ident=None,opacity=1):return '<Shape name="'+name+'"'+(f' id="0:{ident}"' if ident else '')+f' opacity="{opacity}"><PointsPath isClosed="false">'+''.join(f'<StraightVertex x="{x}" y="{y}"/>' for x,y in pts)+'</PointsPath>'+f'<Stroke thickness="{width}" cap="round" join="round"><SolidColor colorValue="{color}"/></Stroke></Shape>'
# Phone screen and front UI; the action inside the demonstrated iPhone is also black.
ui=shape('Dynamic Island',0,-146,58,15,8,color='FF151310')
ui+=shape('Black scan button',0,139,142,24,12,color='FF151310',ident=211)
ui+=shape('Home indicator',0,162,60,3,2,color='FF171510')
ui+=path('Back chevron',[(-63,-120),(-68,-115),(-63,-110)],'FF171510',2)
ui+='<Text name="Screen heading" x="-70" y="-100"><TextStylePaint fontSize="9" fontAssetId="0:950" id="0:951"><Fill><SolidColor colorValue="FF171510"/></Fill></TextStylePaint><TextValueRun styleId="0:951" text="Bổ sung thông tin CCCD"/></Text>'
ui+=shape('UI block',0,-20,142,104,12,color='FFECE6DC')
ui+=shape('UI line 1',-22,54,98,4,2,color='FFCFC4B2')+shape('UI line 2',-7,67,128,4,2,color='FFDDD4C6')
ui+=shape('Glass screen',0,0,169,336,24,color='FFFDFBF7')
ui='<Text name="Scan button label" x="0" y="139" originX="0.5" originY="0.5"><TextStylePaint fontSize="8" fontAssetId="0:950" id="0:952"><Fill><SolidColor colorValue="FFFFFFFF"/></Fill></TextStylePaint><TextValueRun styleId="0:952" text="Bắt đầu quét"/></Text>'+ui
front=node('Front screen',210,ui)
# Back camera assembly: polished triple lens rings and dark optical centres.
back=''
for i,(x,y) in enumerate([(-52,-123),(-52,-76),(-11,-101)]):
    lens=shape('Optical reflection',-3,-5,7,5,2,color='55F5E8D2',ellipse=True)
    lens+=shape('Lens glass',0,0,21,21,0,color='FF22211F',ellipse=True)
    lens+=shape('Inner optical bevel',0,0,25,25,0,metal=True,ellipse=True)
    lens+=shape('Titanium lens rim',0,0,31,31,0,metal=True,ellipse=True)
    lens+=shape('Lens extrusion',2,3,33,33,0,color='FF8E7C61',ellipse=True)
    back+=node('Camera lens '+str(i),230+i,lens,x,y)
back+=shape('Flash',-9,-143,12,12,0,color='FFFDF8E6',ellipse=True)
back+=shape('Lidar',-9,-60,10,10,0,color='FF4B453B',ellipse=True)
back+=shape('Camera island bevel',-33,-103,88,108,20,metal=True)
back+=shape('Antenna region',0,-158,152,14,5,color='10D9B67C')
back+=shape('Satin gold rear panel',0,0,170,336,25)
back=node('Back camera and glass',220,back,opacity=0)
# Sheen follows the device, independently of the card.
sheen='<Shape name="Moving softbox" id="0:240" x="-110" opacity="0"><Rectangle width="46" height="310"/><Fill><LinearGradient startX="-23" startY="0" endX="23" endY="0"><GradientStop colorValue="00FFFFFF" position="0"/><GradientStop colorValue="AAFFFFFF" position="0.5"/><GradientStop colorValue="00FFFFFF" position="1"/></LinearGradient></Fill><ClippingShape sourceId="0:245"/></Shape><Shape id="0:245" name="Glass reflection boundary"><Rectangle width="170" height="336" cornerRadiusTL="25"/></Shape>'
phone=sheen+front+back
phone+=shape('Side button',94,-36,4,42,2,metal=True)+shape('Volume buttons',-94,-53,4,43,2,metal=True)
phone+=shape('Inner glass rim',0,0,177,344,29,color='FF554C3D')
phone+=shape('Bright titanium chamfer',0,0,182,350,32,metal=True)
phone+=shape('Deep gold machined side',5,4,184,352,32,metal=True)
phone=node('iPhone titanium assembly',200,phone,340,231,-.17)
# Identity card: embossed fields and a real separately drawn chip.
card=shape('Embossed portrait head',-40,-10,20,22,0,metal=True,ellipse=True)
card+=shape('Embossed portrait shoulders',-40,11,35,19,9,metal=True)
card+=shape('Portrait recess',-40,0,43,53,12,color='FFA89779')
for i in range(3):card+=shape('Card embossed line '+str(i),21,3+i*11,54-i*6,3,1,color='FFAF9873')
chip=''
for x in [-9,0,9]:chip+=shape('Chip vertical trace',x,0,1,25,0,color='FF8A6F46')
for y in [-5,5]:chip+=shape('Chip horizontal trace',0,y,27,1,0,color='FF8A6F46')
chip+=shape('Secure chip',0,0,31,29,5,metal=True,stroke=(1,'FFB2935E'))
card+=node('Căn cước chip',320,chip,28,-25)
card+=shape('Card inner chamfer',0,0,157,95,14)
card+=shape('Card polished gold edge',0,0,162,100,16,metal=True)
card+=shape('Card thickness',3,3,164,101,16,color='FFAF9570')
card=node('Independent identity card',300,card,590,175,.12,0)
# Scan rings originate at the iPhone top/chip contact, rather than moving the flat picture.
rings=''
for i in range(3):
    rings+=f'<Shape name="Radio ring {i}" id="0:{400+i}" x="381" y="117" opacity="0"><Ellipse width="{42+i*25}" height="{42+i*25}"/><Stroke thickness="2"><SolidColor colorValue="FFB49664"/></Stroke></Shape>'
# Protective sleeve moves off the phone before the reading demonstration.
case='<Shape name="Protective case" id="0:450" x="340" y="231" rotation="-.17" opacity="0.65"><Rectangle width="202" height="370" cornerRadiusTL="38"/><Stroke thickness="5"><SolidColor colorValue="66C8B18B"/></Stroke></Shape>'
body=rings+case+phone+card+shape('Grounding shadow',350,433,250,14,0,color='0C63513A',ellipse=True)+shape('Warm studio background',360,298,720,596,0,color='FFF5F2ED')
anim=keys(450,{14:[(0,231),(90,231),(190,380),(230,450),(260,450),(1260,450)],18:[(0,.65),(100,.65),(210,0),(1260,0)]})
anim+=keys(200,{15:[(0,-.17),(240,-.17),(330,.12),(470,.12),(690,.06),(1100,.06),(1220,-.17),(1260,-.17)],16:[(0,1),(270,1),(300,.08),(330,1),(350,.08),(370,1),(1140,1),(1180,.08),(1220,1),(1260,1)]})
anim+=keys(210,{18:[(0,1),(298,1),(300,0),(358,0),(360,1),(1260,1),(1260,1)]},False)
anim+=keys(220,{18:[(0,0),(298,0),(300,1),(358,1),(360,0),(1260,0),(1260,0)]},False)
anim+=keys(300,{13:[(0,590),(270,590),(345,484),(430,412),(490,403),(540,416),(600,405),(690,409),(1080,409),(1160,570),(1260,590)],14:[(0,175),(270,175),(345,163),(430,123),(490,115),(540,122),(600,112),(690,117),(1080,117),(1160,175),(1260,175)],15:[(0,.12),(345,.12),(430,.04),(690,.04),(1080,.04),(1160,.12),(1260,.12)],18:[(0,0),(270,0),(330,1),(1080,1),(1160,0),(1260,0)]})
for i in range(3):
    values=[];sc=[]
    values=[(0,0),(480,0)];sc=[(0,.8),(480,.8)]
    for f in range(510+i*10,1050,90):
        values.extend([(f,0),(f+20,.65),(f+60,0)])
        sc.extend([(f,.8),(f+60,1.45)])
    values.append((1260,0));sc.append((1260,.8))
    anim+=keys(400+i,{18:values,16:sc,17:sc},False)
anim+=keys(240,{13:[(0,-110),(130,-110),(240,110),(580,-110),(760,110),(1000,-110),(1150,110),(1260,-110)],18:[(0,0),(130,.22),(240,0),(580,.18),(760,0),(1000,.18),(1150,0),(1260,0)]})
captions=[("Tháo vỏ bọc thẻ & làm sạch bề mặt chip",0,240),("Áp sát chip vào mặt lưng điện thoại",240,360),("Nhấn Bắt đầu quét",360,480),("Di chuyển nhẹ thẻ để tìm đúng vị trí đọc NFC",480,720),("Giữ yên thẻ đến khi hoàn tất quá trình quét",720,1260)]
for i,(text,start,end) in enumerate(captions):
    ident=600+i
    label=f'<Text name="Instruction {i+1}" x="360" y="512" width="650" height="74" sizingValue="fixed" alignValue="center" originX="0.5" originY="0" opacity="{1 if i==0 else 0}" id="0:{ident}"><TextStylePaint fontSize="28" lineHeight="36" fontAssetId="0:950" id="0:{620+i}"><Fill><SolidColor colorValue="FF171510"/></Fill></TextStylePaint><TextValueRun styleId="0:{620+i}" text="{escape(text)}"/></Text>'
    body=label+body
    frames=[(0,1 if i==0 else 0)]
    if start:frames += [(start-1,0),(start,1)]
    if end<1260:frames += [(end-1,1),(end,0)]
    frames += [(1260,1 if i==0 else 0)]
    anim+=keys(ident,{18:frames},False).replace('interpolationType="linear"','interpolationType="hold"')
anim+=keys(211,{16:[(0,1),(400,1),(410,.96),(424,1),(1260,1)],17:[(0,1),(400,1),(410,.96),(424,1),(1260,1)]})
font='<FontAsset name="Instruction typography" id="0:950" file="/System/Library/Fonts/Supplemental/Arial.ttf"/>'
build('nfc-guide',body,anim,720,596,assets=font)
