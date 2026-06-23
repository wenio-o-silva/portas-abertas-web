import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { Icons as I } from './Icons';
import { avatarColor, initials } from '../mockData';

  /* ---- Toast system ---- */
  export const ToastCtx = createContext(() => {});
  function useToast() { return useContext(ToastCtx); }

  function ToastHost({ toasts, remove }) {
    return (
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => {
          const ico = t.type === "success" ? I.checkCircle : t.type === "error" ? I.alert : I.info;
          return (
            <div key={t.id} className={"toast " + t.type}>
              <span className="toast-ico">{ico({ size: 20 })}</span>
              <div style={{ flex: 1 }}>
                <div className="toast-title">{t.title}</div>
                {t.msg && <div className="toast-msg">{t.msg}</div>}
              </div>
              <button className="iconbtn" style={{ width: 26, height: 26 }} onClick={() => remove(t.id)} aria-label="Fechar">
                {I.x({ size: 15 })}
              </button>
            </div>
          );
        })}
      </div>
    );
  }

  /* ---- Avatar ---- */
  function Avatar({ name, size = "" }) {
    return (
      <span className={"avatar " + size} style={{ background: avatarColor(name) }} aria-hidden="true">
        {initials(name)}
      </span>
    );
  }

  /* ---- Badge / status ---- */
  function Badge({ tone = "slate", children, dot = false, outline = false }) {
    return <span className={"badge " + (outline ? "badge-outline" : "badge-" + tone)}>{dot && <span className="dot" />}{children}</span>;
  }
  const STATUS = {
    ativo:     { tone: "green", label: "Ativo" },
    inativo:   { tone: "slate", label: "Inativo" },
    pendente:  { tone: "amber", label: "Pendente" },
    aprovada:  { tone: "green", label: "Aprovada" },
    rejeitada: { tone: "red",   label: "Rejeitada" },
  };
  function StatusPill({ value }) {
    const s = STATUS[value] || { tone: "slate", label: value };
    return <Badge tone={s.tone} dot>{s.label}</Badge>;
  }

  /* ---- Button ---- */
  function Button({ variant = "ghost", size = "", icon, iconR, children, className = "", ...rest }) {
    const Ico = icon, IcoR = iconR;
    return (
      <button className={`btn btn-${variant} ${size ? "btn-" + size : ""} ${!children ? "btn-icon" : ""} ${className}`} {...rest}>
        {Ico && Ico({ size: size === "sm" ? 16 : 18 })}
        {children}
        {IcoR && IcoR({ size: size === "sm" ? 16 : 18 })}
      </button>
    );
  }

  /* ---- Fields ---- */
  function Field({ label, required, optional, hint, error, children, className = "" }) {
    return (
      <div className={`field ${error ? "invalid" : ""} ${className}`}>
        {label && (
          <label className="label">
            {label}
            {required && <span className="req" title="Obrigatório">*</span>}
            {optional && <span className="opt">(opcional)</span>}
          </label>
        )}
        {children}
        {error ? <span className="field-err">{I.alert({ size: 13 })}{error}</span> : hint ? <span className="hint">{hint}</span> : null}
      </div>
    );
  }
  function Input({ icon, ...rest }) {
    if (icon) return <div className="input-icon">{icon({ size: 18 })}<input className="input" {...rest} /></div>;
    return <input className="input" {...rest} />;
  }
  function Textarea(props) { return <textarea className="textarea" {...props} />; }
  function Select({ children, ...rest }) { return <select className="select" {...rest}>{children}</select>; }

  function Toggle({ on, onChange, label }) {
    return (
      <button type="button" role="switch" aria-checked={on} aria-label={label} className={"switch " + (on ? "on" : "")} onClick={() => onChange(!on)} />
    );
  }

  function Segmented({ value, options, onChange }) {
    return (
      <div className="segmented" role="tablist">
        {options.map((o) => (
          <button key={o.value} role="tab" aria-selected={value === o.value} className={value === o.value ? "on" : ""} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    );
  }

  /* ---- Search box ---- */
  function SearchBox({ value, onChange, placeholder = "Buscar…", style }) {
    return (
      <div className="search" style={style}>
        {I.search({ size: 18 })}
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
      </div>
    );
  }

  /* ---- Modal ---- */
  function Modal({ children, onClose, width }) {
    useEffect(() => {
      const h = (e) => e.key === "Escape" && onClose && onClose();
      window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
    }, [onClose]);
    return (
      <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose && onClose()}>
        <div className="modal" style={width ? { width } : null} role="dialog" aria-modal="true">{children}</div>
      </div>
    );
  }

  function ConfirmModal({ title, message, confirmLabel = "Confirmar", danger, icon, onConfirm, onClose }) {
    const Ico = icon || (danger ? I.trash : I.alert);
    return (
      <Modal onClose={onClose}>
        <div className="modal-pad">
          <div className="modal-ico" style={{ background: danger ? "var(--red-soft)" : "var(--accent-soft)", color: danger ? "var(--red)" : "var(--accent-700)" }}>
            {Ico({ size: 24 })}
          </div>
          <h3>{title}</h3>
          <p>{message}</p>
        </div>
        <div className="modal-foot">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </Modal>
    );
  }

  /* ---- Drawer ---- */
  function Drawer({ children, onClose }) {
    useEffect(() => {
      const h = (e) => e.key === "Escape" && onClose && onClose();
      window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
    }, [onClose]);
    return (
      <>
        <div className="drawer-overlay" onClick={onClose} />
        <aside className="drawer" role="dialog" aria-modal="true">{children}</aside>
      </>
    );
  }

  /* ---- Empty state ---- */
  function Empty({ icon, title, children }) {
    const Ico = icon || I.search;
    return (
      <div className="empty">
        <div className="empty-ico">{Ico({ size: 30 })}</div>
        <h4>{title}</h4>
        <p>{children}</p>
      </div>
    );
  }

  export { ToastHost, useToast, Avatar, Badge, StatusPill, STATUS, Button, Field, Input, Textarea, Select, Toggle, Segmented, SearchBox, Modal, ConfirmModal, Drawer, Empty };
