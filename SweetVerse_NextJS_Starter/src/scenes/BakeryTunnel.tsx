'use client';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
export default function BakeryTunnel(){
const ref=useRef<any>();
useFrame(()=>{if(ref.current) ref.current.rotation.z += 0.002});
return <mesh ref={ref}>
<cylinderGeometry args={[8,8,40,64,64,true]} />
<meshBasicMaterial wireframe />
</mesh>
}