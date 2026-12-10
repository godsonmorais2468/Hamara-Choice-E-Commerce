import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { Emblem } from "../components/brand/Emblem.tsx";
import { Logo } from "../components/brand/Logo.tsx";
import { Icon } from "../components/ui/Icon.tsx";
import { Picture } from "../components/ui/Picture.tsx";
import { PHOTOS } from "../data/photos.ts";
import { DEMO_ACCOUNT } from "../data/sample.ts";
import { useTitle } from "../hooks/useTitle.ts";
import { signIn } from "../lib/session.ts";
import "./login.css";

interface Errors {
  email?: string;
  password?: string;
  form?: string;
}

export default function Login() {
  useTitle("Sign in");
  const navigate = useNavigate();
  const [email, setEmail] = useState(DEMO_ACCOUNT.email);
  const [password, setPassword] = useState(DEMO_ACCOUNT.password);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const emailBox = useRef<HTMLInputElement>(null);
  const passwordBox = useRef<HTMLInputElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const next: Errors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      next.email = "That email address does not look right.";
    if (!password) next.password = "Enter your password.";
    if (next.email || next.password) {
      setErrors(next);
      setShake(true);
      (next.email ? emailBox : passwordBox).current?.focus();
      return;
    }
    setErrors({});
    setBusy(true);
    // A short wait, so the button has a moment to show it is working. A real sign-in would ask the API here.
    window.setTimeout(() => {
      if (signIn(email, password)) {
        void navigate("/", { viewTransition: true });
      } else {
        setBusy(false);
        setErrors({ form: "That email and password do not match." });
        setShake(true);
      }
    }, 600);
  };

  return (
    <main className="login" id="main">
      <div className="intro" aria-hidden="true">
        <Emblem size={84} />
        <p className="display">Hamara Choice</p>
        <span>Boutique</span>
      </div>
      <aside className="login-art">
        <div className="login-collage" aria-hidden="true">
          <figure>
            <Picture photo={PHOTOS.loginBridal} sizes="30vw" eager quiet />
          </figure>
          <figure>
            <Picture photo={PHOTOS.loginPink} sizes="30vw" quiet />
          </figure>
          <figure>
            <Picture photo={PHOTOS.loginAnarkali} sizes="30vw" quiet />
          </figure>
          <figure>
            <Picture photo={PHOTOS.lehengaYellow} sizes="30vw" quiet />
          </figure>
        </div>
        <span className="login-shade" aria-hidden="true" />
        <div className="login-quote">
          <p className="pill">Indian wear boutique</p>
          <p className="display">Style is a choice.</p>
          <p>Discover a world where individuality meets timeless elegance.</p>
        </div>
      </aside>

      <section className="login-panel">
        <div className="login-logo">
          <Logo />
        </div>

        <div
          className="login-card"
          data-shake={shake || undefined}
          onAnimationEnd={(e) =>
            e.target === e.currentTarget && setShake(false)
          }
        >
          <p className="pill">Welcome back</p>
          <h1 className="display">Sign in</h1>
          <p className="muted login-lead">
            See what is new in this season's wardrobe.
          </p>

          <form noValidate onSubmit={submit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <div className="field-box">
                <input
                  id="email"
                  ref={emailBox}
                  type="email"
                  autoComplete="username"
                  inputMode="email"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {errors.email && (
                <p className="field-error" id="email-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="field-box">
                <input
                  id="password"
                  ref={passwordBox}
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="icon-btn peek"
                  aria-label={show ? "Hide password" : "Show password"}
                  aria-pressed={show}
                  onClick={() => setShow(!show)}
                >
                  <Icon name={show ? "eye-off" : "eye"} />
                </button>
              </div>
              {errors.password && (
                <p className="field-error" id="password-error" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {errors.form && (
              <p className="login-fail" role="alert">
                {errors.form}
              </p>
            )}

            <button
              type="submit"
              className="btn login-submit"
              disabled={busy}
              aria-busy={busy}
            >
              {busy ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Signing in
                </>
              ) : (
                <>
                  Sign in
                  <Icon name="right" className="icon-arrow" />
                </>
              )}
            </button>
          </form>

          <p className="login-demo muted">
            Demo account is filled in. Press Sign in to look around.
          </p>
        </div>

        <p className="login-fine">
          Hamara Choice. Prototype with sample pieces.
        </p>
      </section>
    </main>
  );
}
