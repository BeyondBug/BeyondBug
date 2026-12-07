import {ImageResponse} from 'next/og';
export const runtime='nodejs';
export const alt='BeyondBug — Beyond the Bugs. Beyond the Limits.';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Og(){return new ImageResponse(<div style={{display:'flex',flexDirection:'column',justifyContent:'center',padding:85,width:'100%',height:'100%',background:'#08130e',color:'#e5eee7',border:'2px solid #315c38'}}><div style={{display:'flex',fontSize:20,color:'#d5bc75',letterSpacing:7}}>FOUR MINDS. ONE SWARM.</div><div style={{display:'flex',fontSize:125,fontWeight:700,letterSpacing:-7,marginTop:40}}>BEYOND<span style={{color:'#b4e5b3'}}>BUG.</span></div><div style={{display:'flex',fontSize:35,color:'#b4e5b3',marginTop:25}}>Beyond the Bugs. Beyond the Limits.</div></div>,size)}
