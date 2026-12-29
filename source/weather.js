import * as T from 'three'
import {rng} from './data.js'

// 俯视深度只在第一次下雪或切换校区后生成。雪花和积雪共用同一张图。
const top=128,range=154
export function surfaceWeather(){
 const uniforms={season:{value:0},snow:{value:0},snowDepth:{value:null},extent:{value:new T.Vector3()}}
 function shade(mat){
  const key=mat.userData.key
  const foliage=['canopy','leaves','hedge'].includes(key)
  const ground=['grass','ground','line','paint','paving','asphalt','sport','worn','pebble','labStone','ringTile'].includes(key)
  if(!foliage&&!ground&&!['metal','flat','slate','tar','block','stone','brick','cream','floor','greyBrick','agedBrick','trim','strips','wood','terrazzo','galleryTile','tile','bark'].includes(key))return
  const prev=mat.onBeforeCompile,base=mat.customProgramCacheKey()
  const kind=foliage?'leaf':ground?'ground':'solid'
  mat.customProgramCacheKey=()=>base+'-weather-'+kind
  mat.onBeforeCompile=function(shader,renderer){
   prev.call(this,shader,renderer)
   Object.assign(shader.uniforms,uniforms)
   const vary='varying vec3 snowWorld;varying float slope;varying float leafGroup;\n'
   shader.vertexShader=vary+shader.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     vec4 outdoor=vec4(transformed,1.);
     leafGroup=.5;
     #ifdef USE_INSTANCING
      outdoor=instanceMatrix*outdoor;
      leafGroup=fract(dot(instanceMatrix[3].xyz,vec3(.373,.271,.612)));
     #endif
     snowWorld=(modelMatrix*outdoor).xyz;
     slope=inverseTransformDirection(transformedNormal,viewMatrix).y;
   `)
   shader.fragmentShader=vary+`
    uniform sampler2D snowDepth;
    uniform vec3 extent;
    uniform float snow,season;
    // 先比较深度再插值，避免树影边缘出现方格，也避免屋檐下误积雪。
    float exposed(vec2 at,float y){
     float highest=${top}.0-texture2D(snowDepth,at).r*${range}.0;
     return 1.-smoothstep(${foliage?'.15,1.52':'.07,.42'},highest-y);
    }
    float coverage(vec2 at,float y){
     vec2 size=vec2(textureSize(snowDepth,0));
     vec2 pixel=at*size-.5, f=fract(pixel);
     vec2 p=(floor(pixel)+.5)/size, stepUV=1./size;
     return mix(mix(exposed(p,y),exposed(p+vec2(stepUV.x,0.),y),f.x),
                mix(exposed(p+vec2(0.,stepUV.y),y),exposed(p+stepUV,y),f.x),f.y);
    }
    float fleck(vec2 p){
     vec2 cell=floor(p),a=fract(p);a=a*a*(3.-2.*a);
     vec4 v=fract(dot(cell,vec2(.1031,.3717))+vec4(0.,.1031,.3717,.4748));
     v=fract(v*(v+33.33)*47.17);
     return mix(mix(v.x,v.y,a.x),mix(v.z,v.w,a.x),a.y);
    }
   `+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     ${foliage?`
     // 常绿树只让少量叶簇变化，使用与观察位置无关的分组。
     float tip=smoothstep(.74,.97,leafGroup);
     vec3 tint=season<.5?vec3(1.38,1.22,.84):season<1.5?vec3(.88,1.,.91):
               season<2.5?vec3(1.62,.91,.66):vec3(.85,.91,1.10);
     diffuseColor.rgb*=mix(vec3(1.),tint,tip);`:''}
     // 路面与操场使用双面多边形，按当前可见面判断积雪朝向。
     float up=gl_FrontFacing?slope:-slope;
     if(snow>.001 && up>.08){
      vec2 p=snowWorld.xz;
      vec2 at=(p-extent.xy)*vec2(1.,-1.)/extent.z+.5;
      float field=0.6*fleck(p*.61)+0.27*fleck(p*2.2)+.13*fleck(p*6.);
      float exposure=coverage(at,snowWorld.y);
      float cap=smoothstep(${foliage?'.13,.93':'.27,.89'},up+(field-.5)*.44);
      float drift=${ground?'.45+.49*smoothstep(.23,.68,field)':foliage?'.52+.45*field':'.88+.10*field'};
      vec3 ice=vec3(.83,.90,.98)*(.9+.10*field);
      diffuseColor.rgb=mix(diffuseColor.rgb,ice,cap*exposure*drift*snow);
     }
   `)
  }
 }
 return {uniforms,shade}
}

function snowfall(lite){
 const random=rng(783),count=lite?3600:7700,buf=new Float32Array(count*4)
 for(let i=0;i<buf.length;i++)buf[i]=random()
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(count*3),3))
 g.setAttribute('flake',new T.BufferAttribute(buf,4))
 const m=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{elapsed:{value:0},pixel:{value:1},light:{value:1},snowDepth:{value:null},extent:{value:new T.Vector3()}},
  vertexShader:`
   attribute vec4 flake;
   varying float opacity;
   uniform float elapsed,pixel;
   uniform vec3 extent;
   uniform sampler2D snowDepth;
   void main(){
    float t=elapsed,k=flake.w;
    vec3 size=vec3(40.,27.,40.);
    vec3 p=flake.xyz*size;
    p.x+=t*(.37+k*.28)+.45*sin(t*.82+flake.y*32.);
    p.z+=.32*cos(t*.67+flake.x*36.);
    p.y-=t*(.85+1.05*k);
    vec3 offset=mod(p-cameraPosition+size*.5,size)-size*.5;
    p=cameraPosition+offset;
    vec2 uv=(p.xz-extent.xy)*vec2(1.,-1.)/extent.z+.5;
    float h=${top}.0-texture2D(snowDepth,uv).r*${range}.0;
    float d=length(offset);
    opacity=smoothstep(.025,.29,p.y-h)*(1.-smoothstep(11.,19.5,d))*smoothstep(.45,1.8,d)
      *(1.-smoothstep(10.,13.5,abs(offset.y)))*(.42+.55*k);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    gl_PointSize=pixel*clamp((15.+18.*k)/max(.5,d),1.35,8.);
   }`,
  fragmentShader:`
   varying float opacity;
   uniform float light;
   void main(){
    vec2 p=gl_PointCoord-.5;
    gl_FragColor=vec4(vec3(.88,.94,1.)*light,opacity*(1.-smoothstep(.035,.25,dot(p,p))));
   }`
 })
 const points=new T.Points(g,m)
 points.frustumCulled=false;points.renderOrder=9;points.visible=false
 return points
}

export function winter(viewer){
 const {r,scene}=viewer,flakes=snowfall(viewer.lite)
 const depthMaterial=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
 const size=Math.min(r.capabilities.maxTextureSize,viewer.lite?1536:2048)
 const camera=new T.OrthographicCamera(-1,1,1,-1,0,range)
 let map=null,site=null
 scene.add(flakes)
 function bake(){
  const w=viewer.w
  if(site===w.data.id&&map&&viewer.context.weather.uniforms.snowDepth.value)return
  const [l,n,e,s]=w.data.bounds,cx=(l+e)/2,cz=(n+s)/2,span=Math.max(e-l,s-n)+32
  const u=viewer.context.weather.uniforms
  u.extent.value.set(cx,cz,span)
  if(!map){
   map=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size),minFilter:T.NearestFilter,magFilter:T.NearestFilter})
   map.depthTexture.minFilter=map.depthTexture.magFilter=T.NearestFilter
  }
  camera.left=camera.bottom=-span/2;camera.right=camera.top=span/2
  camera.position.set(cx,top,cz);camera.up.set(0,0,-1);camera.lookAt(cx,0,cz);camera.updateProjectionMatrix()
  const hidden=[],previous=r.getRenderTarget(),override=scene.overrideMaterial,shadows=r.shadowMap.enabled
  try{
   for(const node of scene.children)if(node.visible&&node!==viewer.model){hidden.push(node);node.visible=false}
   // 透明标签、树叶贴片和假阴影不挡雪。实体树冠、雨棚、屋顶和车辆参与遮挡。
   viewer.model.traverseVisible(node=>{
    if((node.isMesh||node.isSprite||node.isPoints||node.isLine)&&
       (!node.isMesh||node.material?.transparent||node.material?.userData.key==='leaves')){
      hidden.push(node);node.visible=false
    }
   })
   r.shadowMap.enabled=false;scene.overrideMaterial=depthMaterial
   r.setRenderTarget(map);r.clear();r.render(scene,camera)
   site=w.data.id
  }finally{
   for(const n of hidden)n.visible=true
   scene.overrideMaterial=override;r.shadowMap.enabled=shadows;r.setRenderTarget(previous)
  }
  u.snowDepth.value=map.depthTexture
  Object.assign(flakes.material.uniforms,{snowDepth:u.snowDepth,extent:u.extent})
 }
 r.domElement.addEventListener('webglcontextrestored',()=>{site=null})
 return {
  flakes,
  set(a){
   const u=viewer.context.weather.uniforms
   u.season.value=a.season??0
   u.snow.value=a.snow?1:0
   if(a.snow)bake()
   else if(site!==viewer.w.data.id)site=null
   flakes.material.uniforms.light.value=.68+.32*a.day
   flakes.visible=!!a.snow
  },
  frame(view,t,steady){
   if(viewer.illumination.snow&&!site)bake()
   const u=flakes.material.uniforms
   flakes.visible=!!viewer.illumination.snow&&view.y<105
   if(flakes.visible){
    u.pixel.value=r.getPixelRatio()
    u.elapsed.value=steady?0:t
   }
  }
 }
}
