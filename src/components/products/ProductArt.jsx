function ProductArt({ kind }) {
  return <div className={`product-art art-${kind}`} aria-hidden="true">
    {kind === 'monitor' ? <div className="monitor"><div className="monitor-screen"><span>SYS</span><strong>120</strong><span>DIA&nbsp; 80</span></div><i /></div> :
      <div className="product-container"><div className="product-cap" /><div className="product-label"><span className="mini-cross">✚</span><strong>{kind === 'bottle' ? 'DAILY\nWELLNESS' : kind === 'solution' ? 'GENTLE\nCARE' : 'PHARMACY\nCARE'}</strong><small>{kind === 'bottle' ? 'VITAMINS' : kind === 'solution' ? 'ANTISEPTIC' : 'MEDICINE'}</small><i /></div></div>}
  </div>
}

export default ProductArt
