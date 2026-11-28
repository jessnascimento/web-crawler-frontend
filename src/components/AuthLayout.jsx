export default function AuthLayout({ kicker, title, text, children }) {
  return (
    <div className="auth-stage">
      <section className="auth-card">
        <aside className="auth-aside">
          <div>
            <p className="auth-brand">Precifica</p>
            {kicker && <p className="auth-kicker">{kicker}</p>}
            <h1>{title}</h1>
            <p>{text}</p>
            <div className="auth-bars" aria-hidden="true">
              <span style={{ height: '38%' }} />
              <span style={{ height: '58%' }} />
              <span style={{ height: '46%' }} />
              <span style={{ height: '78%' }} />
              <span style={{ height: '100%' }} />
            </div>
          </div>
          <small>© Precifica — protótipo de interface</small>
        </aside>
        <div className="auth-form">
          <div className="auth-form-inner">{children}</div>
        </div>
      </section>
    </div>
  )
}
