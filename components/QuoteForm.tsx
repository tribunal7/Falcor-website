'use client';
import {FormEvent,useEffect,useState} from 'react';
import {trackEvent} from '@/lib/analytics';
import {products} from '@/lib/data';

export default function QuoteForm({product,allowSample=false}:{product?:string;allowSample?:boolean}){
  const [selectedProduct,setSelectedProduct]=useState(product||'');
  const [submitting,setSubmitting]=useState(false);
  const [submitError,setSubmitError]=useState('');

  useEffect(()=>{
    if(product){setSelectedProduct(product);return;}
    const fromUrl=new URLSearchParams(window.location.search).get('product');
    if(fromUrl) setSelectedProduct(fromUrl);
  },[product]);

  async function handleSubmit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    setSubmitError('');
    setSubmitting(true);

    const form=event.currentTarget;
    const formData=new FormData(form);
    if(formData.get('sample')) formData.set('message','Sample requested. '+String(formData.get('message')||''));
    const body=new URLSearchParams();
    formData.forEach((value,key)=>body.append(key,String(value)));

    try{
      const response=await fetch('/',{
        method:'POST',
        headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:body.toString(),
      });
      if(!response.ok) throw new Error('Submission failed');
      trackEvent('generate_lead');
      window.location.replace('/thank-you/');
    }catch{
      setSubmitError('We could not send your request. Please try again.');
      setSubmitting(false);
    }
  }

  return <form className="quote-form" name="falcor-quote" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit}>
    <input type="hidden" name="form-name" value="falcor-quote"/>
    <p className="hidden-field"><label>Don’t fill this out: <input name="bot-field"/></label></p>

    <div className="form-grid">
      <label>First Name
        <input required name="first-name" type="text" autoComplete="given-name"/>
      </label>

      <label>Last Name
        <input required name="last-name" type="text" autoComplete="family-name"/>
      </label>

      <label>Company <span className="optional-label">(Optional)</span>
        <input name="company" type="text" autoComplete="organization"/>
      </label>

      <label>Email
        <input required name="email" type="email" autoComplete="email"/>
      </label>

      <label>Phone Number
        <input
          required
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          pattern="[0-9]{10}"
          minLength={10}
          maxLength={10}
          title="Enter a 10-digit phone number using numbers only."
          placeholder="5613134217"
        />
      </label>

      <label>Project Type
        <select required name="project-type" defaultValue="">
          <option value="" disabled>Select project type</option>
          <option>Commercial</option>
          <option>Residential</option>
          <option>Hospitality</option>
          <option>Multifamily</option>
          <option>Other</option>
        </select>
      </label>

      <label>Product of Interest
        <select required name="product" value={selectedProduct} onChange={e=>setSelectedProduct(e.target.value)}>
          <option value="">Select a product</option>
          {products.map(p=>{
            const label=p.slug.startsWith('snowflake-calacatta-')?p.name+' '+p.size:p.name
            return <option key={p.slug} value={label}>{label}</option>
          })}
          {selectedProduct==='Snowflake Calacatta'&&<option>Snowflake Calacatta</option>}
          {['32x32','24x48'].map(size=><option key={size} value={`Calacatta Vena ${size}`}>Calacatta Vena {size}</option>)}
        </select>
      </label>

      <label>Approx. Square Footage
        <input required name="square-footage" type="number" min="1" step="1"/>
      </label>

      <label>ZIP Code
        <input
          required
          name="zip"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          pattern="[0-9]{5}"
          minLength={5}
          maxLength={5}
          title="Enter a 5-digit ZIP code."
          placeholder="33427"
        />
      </label>

      <label>Project Timeline
        <select required name="timeline" defaultValue="">
          <option value="" disabled>Select project timeline</option>
          <option value="1-2 weeks">1–2 weeks</option>
          <option value="3-4 weeks">3–4 weeks</option>
          <option value="5-10 weeks">5–10 weeks</option>
          <option value="longer than 10 weeks">Longer than 10 weeks</option>
        </select>
      </label>
    </div>

    {allowSample && <label style={{display:'flex',alignItems:'center',gap:10}}><input name="sample" type="checkbox" value="Requested" style={{width:18,height:18}}/>Include a sample request for the selected tile</label>}
    <label>Project Details <span className="optional-label">(Optional)</span>
      <textarea name="message" rows={5} placeholder="Tell us what you’re sourcing and where it needs to go."/>
    </label>

    {submitError&&<p className="form-error" role="alert">{submitError}</p>}
    <button className="button button-dark" type="submit" disabled={submitting}>{submitting?'Sending…':'Send Project Request'}</button>
    <p className="form-note">Nationwide delivery available. Free delivery on orders of 2,600 sq. ft. or more</p>
  </form>
}
