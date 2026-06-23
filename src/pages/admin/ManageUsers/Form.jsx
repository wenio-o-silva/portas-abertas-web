import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, Button, Field, Input, Select } from '../../../components/UI';
import { ADMINS } from '../../../mockData';

export const UserForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const existing = isEdit ? ADMINS.find(a => a.id === Number(id)) : null;

  const [f, setF] = useState(() => existing ? { ...existing, password: "", invite: false }
    : { name: "", email: "", role: "Editor", password: "", status: "ativo", invite: true });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  function validate() {
    const e = {};
    if (!f.name.trim()) e.name = "Informe o nome completo.";
    if (!f.email.trim()) e.email = "Informe o e-mail.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = "E-mail inválido.";
    else { const dup = ADMINS.find((a) => a.email.toLowerCase() === f.email.trim().toLowerCase() && (!existing || a.id !== existing.id)); if (dup) e.email = "Este e-mail já está cadastrado (RN04)."; }
    if (!isEdit && !f.invite && f.password.length < 6) e.password = "Senha temporária deve ter ao menos 6 caracteres.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit() {
    if (!validate()) { const el = document.querySelector(".field.invalid"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    navigate("/admin/users");
  }

  const onCancel = () => navigate("/admin/users");

  return (
    <div className="content-narrow form-page" style={{ maxWidth: 720 }}>
      <button className="back-link" onClick={onCancel}>{I.arrowLeft({ size: 16 })} Voltar para usuários</button>
      <div className="form-head">
        <div>
          <h2 className="page-title">{isEdit ? "Editar administrador" : "Novo administrador"}</h2>
          <p className="page-sub">{isEdit ? `Atualize o perfil e o acesso de ${existing?.name.split(" ")[0]}.` : "Cadastre um novo membro da equipe com acesso ao painel."}</p>
        </div>
      </div>

      {Object.keys(errors).length > 0 && (
        <div className="banner-error" role="alert">{I.alert({ size: 18 })}<span>Verifique os campos destacados antes de salvar.</span></div>
      )}

      <div className="card card-pad" style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 8 }}>
        <div className="user-form-head">
          <Avatar name={f.name || "Novo Admin"} size="lg" />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{f.name || "Novo administrador"}</div>
            <div className="muted" style={{ fontSize: 13 }}>{f.email || "e-mail a definir"}</div>
          </div>
        </div>
        <hr className="divider" />

        <div className="grid-2">
          <Field label="Nome completo" required error={errors.name}><Input value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Ex.: Maria Souza" /></Field>
          <Field label="E-mail" required error={errors.email}><Input value={f.email} icon={I.mail} onChange={(e) => set("email", e.target.value)} placeholder="maria@portasabertas.org" /></Field>
        </div>

        <div className="grid-2">
          <Field label="Perfil de acesso" required hint="Coordenação pode gerenciar a equipe.">
            <Select value={f.role} onChange={(e) => set("role", e.target.value)}>
              <option>Editor</option><option>Coordenação</option>
            </Select>
          </Field>
          <Field label="Status" required>
            <Select value={f.status} onChange={(e) => set("status", e.target.value)}>
              <option value="ativo">Ativo</option><option value="inativo">Inativo</option>
            </Select>
          </Field>
        </div>

        <hr className="divider" />
        <div className="section-title" style={{ margin: 0 }}>Acesso à plataforma</div>

        {!isEdit && (
          <label className="invite-row">
            <input type="checkbox" checked={f.invite} onChange={(e) => set("invite", e.target.checked)} />
            <div>
              <div className="mod-title">Enviar convite por e-mail</div>
              <div className="hint">O usuário define a própria senha pelo link enviado. Recomendado.</div>
            </div>
          </label>
        )}

        {(isEdit || !f.invite) && (
          <Field label={isEdit ? "Redefinir senha" : "Senha temporária"} optional={isEdit} required={!isEdit && !f.invite} error={errors.password}
            hint={isEdit ? "Deixe em branco para manter a senha atual." : "Mínimo de 6 caracteres."}>
            <div className="input-icon">
              {I.lock({ size: 18 })}
              <input className="input" style={{ paddingLeft: 42, paddingRight: 46 }} type={show ? "text" : "password"} value={f.password} onChange={(e) => set("password", e.target.value)} placeholder="••••••••" />
              <button type="button" className="pass-toggle" onClick={() => setShow(!show)} aria-label="Mostrar/ocultar">{(show ? I.eyeOff : I.eye)({ size: 18 })}</button>
            </div>
          </Field>
        )}
      </div>

      <div className="sticky-foot">
        <div className="spacer" />
        <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button variant="primary" icon={I.check} onClick={submit}>{isEdit ? "Salvar alterações" : "Cadastrar administrador"}</Button>
      </div>
    </div>
  );
};
