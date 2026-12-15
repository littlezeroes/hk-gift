#include <algorithm>
#include <array>
#include <cmath>
#include <cstdio>
#include <vector>
using namespace std;
float clampf(float v,float a=0,float b=1){return max(a,min(b,v));}
float smooth(float a,float b,float v){float t=clampf((v-a)/(b-a));return t*t*(3-2*t);}
int main(){const int w=1024,h=848,n=w*h*3,step=2,mw=w/step,mh=h/step;vector<unsigned char> src(n),out(n),mask(mw*mh),seen(mw*mh),card(mw*mh);vector<int> q(mw*mh),largest;
while(fread(src.data(),1,n,stdin)==n){out=src;fill(mask.begin(),mask.end(),0);fill(seen.begin(),seen.end(),0);fill(card.begin(),card.end(),0);largest.clear();
for(int y=0;y<mh*.74;y++)for(int x=mw*.10;x<mw*.9;x++){int p=((y*step+step/2)*w+x*step+step/2)*3;float r=src[p],g=src[p+1],b=src[p+2],hi=max({r,g,b}),lo=min({r,g,b}),d=hi-lo;if(d<25)continue;float hue=hi==r?fmod((g-b)/d,6.f):hi==g?(b-r)/d+2:(r-g)/d+4;hue*=60;if(hue<0)hue+=360;if(hue>=20&&hue<174)mask[y*mw+x]=1;}
for(int seed=0;seed<mw*mh;seed++)if(mask[seed]&&!seen[seed]){int a=0,z=1;q[0]=seed;seen[seed]=1;while(a<z){int i=q[a++],x=i%mw,y=i/mw;for(int k:{i-1,i+1,i-mw,i+mw})if(k>=0&&k<mw*mh&&!seen[k]&&mask[k]&&abs(k%mw-x)+abs(k/mw-y)==1){seen[k]=1;q[z++]=k;}}if(z>(int)largest.size())largest.assign(q.begin(),q.begin()+z);}
int minx=mw,miny=mh,maxx=0,maxy=0;if(largest.size()>30){for(int i:largest){card[i]=1;minx=min(minx,i%mw);maxx=max(maxx,i%mw);miny=min(miny,i/mw);maxy=max(maxy,i/mw);}fill(seen.begin(),seen.end(),0);int a=0,z=0;for(int y=miny;y<=maxy;y++)for(int x:{minx,maxx}){int i=y*mw+x;if(!card[i]&&!seen[i]){seen[i]=1;q[z++]=i;}}for(int x=minx;x<=maxx;x++)for(int y:{miny,maxy}){int i=y*mw+x;if(!card[i]&&!seen[i]){seen[i]=1;q[z++]=i;}}while(a<z){int i=q[a++],x=i%mw,y=i/mw;for(int k:{i-1,i+1,i-mw,i+mw})if(k>=0&&k<mw*mh&&!seen[k]&&!card[k]&&k%mw>=minx&&k%mw<=maxx&&k/mw>=miny&&k/mw<=maxy&&abs(k%mw-x)+abs(k/mw-y)==1){seen[k]=1;q[z++]=k;}}for(int y=miny;y<=maxy;y++)for(int x=minx;x<=maxx;x++)if(!seen[y*mw+x])card[y*mw+x]=1;}
// Derive the device's outer silhouette so screen UI, sheet and cancel button stay unchanged.
fill(mask.begin(),mask.end(),0);fill(seen.begin(),seen.end(),0);largest.clear();
for(int y=0;y<mh*.95;y++)for(int x=mw*.12;x<mw*.9;x++){int i=y*mw+x,p=((y*step+step/2)*w+x*step+step/2)*3;float r=src[p],g=src[p+1],b=src[p+2],hi=max({r,g,b}),lo=min({r,g,b});float d=sqrt((r-231)*(r-231)+(g-248)*(g-248)+(b-248)*(b-248));if(!card[i]&&d>24&&hi-lo<40&&hi>30)mask[i]=1;}
for(int seed=0;seed<mw*mh;seed++)if(mask[seed]&&!seen[seed]){int a=0,z=1;q[0]=seed;seen[seed]=1;while(a<z){int i=q[a++],x=i%mw,y=i/mw;for(int k:{i-1,i+1,i-mw,i+mw})if(k>=0&&k<mw*mh&&!seen[k]&&mask[k]&&abs(k%mw-x)+abs(k/mw-y)==1){seen[k]=1;q[z++]=k;}}if(z>(int)largest.size())largest.assign(q.begin(),q.begin()+z);}
using P=array<float,2>;vector<P> points,hull;if(largest.size()>360)for(int i:largest)points.push_back({float(i%mw*step+step/2),float(i/mw*step+step/2)});sort(points.begin(),points.end());
auto cross=[](P a,P b,P c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);};
for(P p:points){while(hull.size()>1&&cross(hull[hull.size()-2],hull.back(),p)<=0)hull.pop_back();hull.push_back(p);}int lower=hull.size();for(int k=int(points.size())-2;k>=0;k--){P p=points[k];while((int)hull.size()>lower&&cross(hull[hull.size()-2],hull.back(),p)<=0)hull.pop_back();hull.push_back(p);}if(hull.size()>1)hull.pop_back();
vector<array<float,4>> edges;for(int i=0;i<(int)hull.size();i++){P a=hull[i],b=hull[(i+1)%hull.size()];float dx=b[0]-a[0],dy=b[1]-a[1],len=sqrt(dx*dx+dy*dy);if(len>0)edges.push_back({-dy/len,dx/len,a[0],a[1]});}
for(int y=0;y<h;y++)for(int x=0;x<w;x++){int p=(y*w+x)*3;float r=src[p],g=src[p+1],b=src[p+2],hi=max({r,g,b}),lo=min({r,g,b}),d=hi-lo;int cell=(y/step)*mw+x/step;
// Protected original CCCD: no grade, no neutralisation, no surface overlay.
if(card[cell])continue;
float bgdist=sqrt((r-231)*(r-231)+(g-248)*(g-248)+(b-248)*(b-248));float bg=1-smooth(8,22,bgdist);if(bg>.02){float target[3]={245+r-231,242+g-248,237+b-248};for(int c=0;c<3;c++)out[p+c]=clampf(src[p+c]*(1-bg)+target[c]*bg,0,255);if(bg>.98)continue;}
float hue=0;if(d>0){hue=hi==r?fmod((g-b)/d,6.f):hi==g?(b-r)/d+2:(r-g)/d+4;hue*=60;if(hue<0)hue+=360;}
// Caption typography is neutral black; only the original system scan icon remains blue.
if(y>h*.79 && d>23 && hue>=150 && hue<=220 && bgdist>20){float alpha=clampf((231-r)/210);const int paper[3]={245,242,237};for(int c=0;c<3;c++)out[p+c]=clampf(paper[c]*(1-alpha)+8*alpha,0,255);continue;}
if(y>h*.96||x<w*.12||x>w*.90)continue;
// Turquoise action in the original phone becomes black; printed card is masked above.
if(d>45&&hue>=174&&hue<=202&&hi<245){for(int c=0;c<3;c++)out[p+c]=12+(src[p+c]-lo)*.035;continue;}
// Relight the existing neutral device surfaces in champagne, preserving its geometry and lettering.
float edgeDistance=1e6,nx=0,ny=0;
for(auto e:edges){float distance=e[0]*(x-e[2])+e[1]*(y-e[3]);if(distance<edgeDistance){edgeDistance=distance;nx=e[0];ny=e[1];}}
if(!edges.empty() && edgeDistance>=-3 && edgeDistance<25 && d<36 && bgdist>20 && hi>=0){
 const float depth=edgeDistance,angle=atan2(ny,nx);
 const float u=x/(float)w+.32*y/h;
 const float softbox=exp(-pow((u-.46)/.022,2.f));
 const float bevel=.52+.29*sin((depth+1.4)*.76+angle*.58);
 const float facing=(nx*.62+ny*.78)*.5+.5;
 const float brightness=clampf(bevel+.20*facing+.32*softbox,.12,1);
 const float highlight=smooth(.78,1,brightness);
 const float body=clampf(brightness/.82);
 const float shade[3]={49,39,26},champagne[3]={224,198,153},white[3]={255,250,237};
 const float coverage=smooth(17,28,bgdist)*smooth(-3,0,depth)*(1-smooth(23,25,depth));
 for(int c=0;c<3;c++){float value=shade[c]*(1-body)+champagne[c]*body;value=value*(1-highlight)+white[c]*highlight;out[p+c]=clampf(out[p+c]*(1-coverage)+value*coverage,0,255);}
}
}
fwrite(out.data(),1,n,stdout);
}
}
