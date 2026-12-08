import React from 'react';
import {AbsoluteFill, Composition, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const font = "'ProofNoto','Noto Sans','DejaVu Sans',Arial,sans-serif";
const FontFace = () => <style>{`@font-face{font-family:'ProofNoto';src:url('${staticFile('fonts/NotoSans-Black.ttf')}') format('truetype');font-weight:700 1000;}`}</style>;
const pop = (frame, fps, delay=0) => spring({frame: frame-delay, fps, config:{damping:11, stiffness:180, mass:0.7}});
const fadeOut = (frame, start, end) => interpolate(frame, [start,end], [1,0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});

function Background({tone}) {
  return <AbsoluteFill style={{background:tone==='bubble'?'linear-gradient(160deg,#ffe3f1,#c9f2ff 55%,#fff3b0)':'linear-gradient(160deg,#102a43,#0b7285 55%,#f59f00)', fontFamily:font}}>
    <div style={{position:'absolute',left:210,top:620,width:660,height:660,borderRadius:90,background:'rgba(255,255,255,.92)',boxShadow:'0 35px 80px rgba(0,0,0,.28)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',color:'#334155',fontSize:54,fontWeight:900,textAlign:'center',lineHeight:1.15}}>RUANG<br/>PRODUK<br/><span style={{fontSize:30,fontWeight:700}}>synthetic proof</span></div>
    <div style={{position:'absolute',inset:54,border:'4px dashed rgba(255,255,255,.45)',borderRadius:36}}/>
  </AbsoluteFill>;
}

function DynamicAffiliate(){
  const frame=useCurrentFrame(); const {fps}=useVideoConfig();
  const s=pop(frame,fps,0), s2=pop(frame,fps,35), s3=pop(frame,fps,72);
  return <AbsoluteFill style={{fontFamily:font}}><FontFace/><Background/>
    <div style={{position:'absolute',top:120,left:70,right:70,textAlign:'center',transform:`scale(${s}) rotate(${-2+2*s}deg)`,opacity:fadeOut(frame,105,120)}}>
      <div style={{display:'inline-block',background:'#111827',color:'white',padding:'28px 36px',borderRadius:28,border:'7px solid white',boxShadow:'0 16px 0 rgba(0,0,0,.35)',fontSize:82,fontWeight:1000,lineHeight:1.02}}>DAPUR <span style={{color:'#ffe600'}}>KEMAS</span><br/>DALAM 10 SAAT!</div>
    </div>
    <div style={{position:'absolute',left:90,right:90,bottom:330,textAlign:'center',transform:`translateY(${(1-s2)*70}px) scale(${s2})`,opacity:s2}}>
      <span style={{background:'rgba(0,0,0,.72)',color:'white',padding:'18px 28px',borderRadius:22,fontSize:52,fontWeight:900}}>Susun. Capai. <span style={{color:'#7CFC00'}}>Siap!</span></span>
    </div>
    <div style={{position:'absolute',left:150,right:150,bottom:150,textAlign:'center',transform:`scale(${s3})`,opacity:s3}}>
      <div style={{background:'#e11d48',color:'white',padding:'26px 30px',borderRadius:999,border:'6px solid white',boxShadow:'0 14px 0 rgba(0,0,0,.3)',fontSize:54,fontWeight:1000}}>KLIK BEG KUNING</div>
    </div>
  </AbsoluteFill>;
}

function BubblePop(){
  const frame=useCurrentFrame(); const {fps}=useVideoConfig();
  const s=pop(frame,fps,0), s2=pop(frame,fps,38), s3=pop(frame,fps,74);
  const wobble=Math.sin(frame/5)*2;
  return <AbsoluteFill style={{fontFamily:font}}><FontFace/><Background tone="bubble"/>
    <div style={{position:'absolute',top:105,left:75,right:75,textAlign:'center',transform:`scale(${s}) rotate(${wobble}deg)`}}>
      <div style={{position:'relative',display:'inline-block',background:'white',color:'#7c2d12',padding:'34px 42px',borderRadius:90,border:'9px solid #ff4d8d',boxShadow:'0 16px 0 #7dd3fc,0 28px 45px rgba(0,0,0,.22)',fontSize:78,fontWeight:1000,lineHeight:1.05}}>WAH, <span style={{color:'#db2777'}}>SENANGNYA!</span></div>
    </div>
    <div style={{position:'absolute',left:95,right:180,bottom:360,transform:`scale(${s2}) rotate(-2deg)`,opacity:s2}}>
      <div style={{background:'#fef08a',color:'#713f12',padding:'24px 30px',borderRadius:80,border:'7px solid white',outline:'5px solid #f59e0b',boxShadow:'0 12px 0 rgba(0,0,0,.18)',fontSize:50,fontWeight:1000,textAlign:'center'}}>Guna setiap hari ✓</div>
    </div>
    <div style={{position:'absolute',left:170,right:170,bottom:145,textAlign:'center',transform:`scale(${s3}) rotate(${Math.sin(frame/4)*1.5}deg)`,opacity:s3}}>
      <div style={{background:'#22c55e',color:'white',padding:'26px 28px',borderRadius:80,border:'7px solid white',boxShadow:'0 13px 0 #166534',fontSize:52,fontWeight:1000}}>TEKAN LINK!</div>
    </div>
  </AbsoluteFill>;
}

function Root(){
  return <>
    <Composition id="DynamicAffiliateProof" component={DynamicAffiliate} durationInFrames={150} fps={30} width={1080} height={1920}/>
    <Composition id="BubblePopProof" component={BubblePop} durationInFrames={150} fps={30} width={1080} height={1920}/>
  </>;
}
registerRoot(Root);
