import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const tau = Math.PI * 2;
const pulse = (phase: number) => phase < .35 || phase > .91 ? 0 :
  Math.sin(Math.PI * (phase - .35) / .56) ** 2;

export function createCube(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(34, 1, .1, 80);
  const cluster = new T.Group();
  scene.add(cluster);
  scene.add(new T.HemisphereLight(0xb8edff, 0x211449, 2));
  for (const [color, x, y, z] of [[0x69f6ff,-4,5,6],[0xaa63ff,4,1,4],[0x477aff,2,4,-3]]) {
    const lamp = new T.DirectionalLight(color, 3); lamp.position.set(x,y,z); scene.add(lamp);
  }
  const shell = new RoundedBoxGeometry(.89,.89,.89,2,.065);
  const outlineBox = new T.BoxGeometry(.86,.86,.86);
  const outline = new T.EdgesGeometry(outlineBox); outlineBox.dispose();
  const tiles: T.Mesh[] = [];
  for(let x=-1;x<=1;x++) for(let y=-1;y<=1;y++) for(let z=-1;z<=1;z++) {
    const violet = x+y*.4>0;
    const mat = new T.MeshStandardMaterial({color:violet?0x342875:0x12577b,roughness:.29,metalness:.43});
    const tile = new T.Mesh(shell,mat);
    tile.userData.home = new T.Vector3(x,y,z);
    const i=tiles.length;
    tile.userData.drift = new T.Vector3(x*1.1+.34*Math.sin(i*7),y*1.1+.4*Math.cos(i*3),z*1.1+.3*Math.sin(i*2));
    const edge = new T.LineSegments(outline,new T.LineBasicMaterial({color:violet?0xc49aff:0x70f5ff}));
    tile.add(edge); cluster.add(tile); tiles.push(tile);
  }
  const dust = new Float32Array(160*3);
  for(let i=0;i<160;i++){
    const angle=i*2.39996, radius=3.4+(i%13)*.22;
    dust.set([Math.cos(angle)*radius,Math.sin(i*31.2)*3.5,Math.sin(angle)*radius],i*3);
  }
  const particleGeometry=new T.BufferGeometry();
  particleGeometry.setAttribute('position',new T.BufferAttribute(dust,3));
  const particles=new T.Points(particleGeometry,new T.PointsMaterial({color:0x9bceff,size:.034,transparent:true,opacity:.75}));
  scene.add(particles);
  const ray=new T.Raycaster(), pointer=new T.Vector2(9,9);
  let px=0,py=0;
  function resize(w:number,h:number){
    camera.aspect=w/h;camera.position.z=Math.max(13,13/camera.aspect);
    camera.updateProjectionMatrix();renderer.setSize(w,h,false);
  }
  function draw(t:number, burst=0, reduced=false) {
    const a=t*tau/12;
    const spread=reduced?burst:Math.max(pulse((t%12)/12),burst);
    px+=(Math.abs(pointer.x)<=1?pointer.x-px:-px)*.13;
    py+=(Math.abs(pointer.y)<=1?pointer.y-py:-py)*.13;
    cluster.rotation.set(.38+.26*Math.sin(a)+(reduced?0:py*.14),.59+a+(reduced?0:px*.22),-.12+.16*Math.cos(a));
    cluster.position.y=.12*Math.sin(a);
    particles.rotation.y=a;
    for(const tile of tiles){
      tile.position.copy(tile.userData.home).addScaledVector(tile.userData.drift,spread);
      tile.rotation.set(tile.userData.drift.y*spread*.43,tile.userData.drift.z*spread*.49,0);
    }
    scene.updateMatrixWorld(); camera.updateMatrixWorld();
    ray.setFromCamera(pointer,camera);
    const hit=ray.intersectObjects(tiles,false)[0]?.object;
    for(const tile of tiles){
      tile.scale.setScalar(tile===hit?1.08:1);
      tile.material.emissive.setHex(tile===hit?0x1689ad:0x020419);
    }
    renderer.render(scene,camera);
  }
  return {resize,draw,pointer,dispose(){
    shell.dispose();outline.dispose();particleGeometry.dispose();particles.material.dispose();
    for(const tile of tiles){tile.material.dispose();tile.children[0].material.dispose()}
    renderer.dispose();
  }};
}

