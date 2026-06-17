'use client';
import { Canvas } from '@react-three/fiber';
import BakeryTunnel from '../scenes/BakeryTunnel';
export default function Hero(){
return <main style={{height:'100vh'}}>
<Canvas><BakeryTunnel /></Canvas>
<div style={{position:'absolute',top:'40%',left:'10%',color:'#fff'}}>
<h1>SweetVerse</h1><p>Handcrafted Desserts For Modern Tastes</p>
</div></main>
}