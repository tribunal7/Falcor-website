'use client'
import {useState} from 'react'
export default function ImportTools({squareInches=1152}:{squareInches?:number}={}){
 const [area,A]=useState(''),[extra,E]=useState('10'),[box,B]=useState('')
 const valid=+area>0&&+area<=10000000&&extra!==''&&+extra>=0&&+extra<=100&&(!box||+box>0)
 const total=Math.ceil(+area*(100+Number(extra))-1e-8)/100
 return <div className="estimate-fields">
 <label>Measured area (sq. ft.)<input type="number" min="0" step="any" placeholder="e.g. 1200" value={area} onChange={e=>A(e.target.value)}/></label>
 <label>Extra for cuts and spares (%)<input type="number" min="0" max="100" step="any" value={extra} onChange={e=>E(e.target.value)}/></label>
 <label>Coverage per box (sq. ft.) · Optional<input type="number" min="0" step="any" placeholder="Use carton label" value={box} onChange={e=>B(e.target.value)}/></label>
 <output aria-live="polite">{valid?<><strong>{total.toLocaleString('en-US')} sq. ft. with allowance</strong><br/>About {Math.ceil(total*144/squareInches-1e-10)} nominal tiles{box?' · '+Math.ceil(total/Number(box)-1e-10)+' whole boxes':''}</>:area?'Check the area, allowance (0–100%) and carton coverage.':'Enter your project area to estimate the order.'}</output>
 </div>
}
export function SampleLink(){
 return <a className="text-link" href="#quote" onClick={()=>{const box=document.querySelector<HTMLInputElement>('#quote input[name=sample]');if(box)box.checked=true}}>Request a sample →</a>
}