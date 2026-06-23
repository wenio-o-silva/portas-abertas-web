import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Avatar, Button, Field, Input, Select } from '../../../components/UI';

export function UserForm({ admins, onCancel, onSave, isEdit }) {
  const { id } = useParams();
  const existing = isEdit ? admins.find(a => a.uuid === id) : null;

  const [f, setF] = useState(() => existing ? { ...existing, senhaHash: "" }
    : { nome: "", cpf: "", email: "", role: "Editor", senhaHash: "", status: "ativo" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  function validate() {
    const e = {};
    if (!f.nome.trim()) e.nome = "Informe o nome completo.";
    if (!f.cpf.trim() || f.cpf.length !== 11) e.cpf = "CPF inválido (11 dígitos).";
    if (!f.email.trim()) e.email = "Informe o e-mail.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = "E-mail inválido.";
    else { const dup = admins.find((a) => a.email.toLowerCase() === f.email.trim().toLowerCase() && (!existing || a.uuid !== existing.uuid)); if (dup) e.email = "Este e-mail já está cadastrado (RN04)."; }
    if (!isEdit && f.senhaHash.length < 6) e.senhaHash = "A senha deve ter ao menos 6 caracteres.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  
  function submit() {
    if (!validate()) { const el = document.querySelector(".field.invalid"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    onSave(f, isEdit);
  }

  return (
    <div className="content-narrow form-page" style={{ maxWidth: 720 }}>
      <button className="back-link" onClick={onCancel}>{I.arrowLeft({ size: 16 })} Voltar para usuários</button>
      <div className="form-head">
        <div>
          <h2 className="page-title">{isEdit ? "Editar administrador" : "Novo administrador"}</h2>
          <p className="page-sub">{isEdit && existing ? `Atualize o perfil e o acesso de ${existing.nome.split(" ")[0]}.` : "Cadastre um novo membro da equipe com acesso ao painel."}</p>
        </div>
      </div>

      {Object.keys(errors).length > 0 && (
        <div className="banner-error" role="alert">{I.alert({ size: 18 })}<span>Verifique os campos destacados antes de salvar.</span></div>
      )}

      <div className="card card-pad" style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 8 }}>
        <div className="user-form-head">
          <Avatar name={f.nome || "Novo Admin"} size="lg" />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{f.nome || "Novo administrador"}</div>
            <div className="muted" style={{ fontSize: 13 }}>{f.email || "e-mail a definir"}</div>
          </div>
        </div>
        <hr className="divider" />

        <div className="grid-2">
          <Field label="Nome completo" required error={errors.nome}><Input value={f.nome} onChange={(e) => set("nome", e.target.value)} placeholder="Ex.: Maria Souza" /></Field>
          <Field label="CPF (Apenas números)" required error={errors.cpf}><Input value={f.cpf} onChange={(e) => set("cpf", e.target.value)} placeholder="00011122233" maxLength={11} /></Field>
        </div>

        <div className="grid-2">
          <Field label="E-mail" required error={errors.email}><Input value={f.email} icon={I.mail} onChange={(e) => set("email", e.target.value)} placeholder="maria@portasabertas.org" /></Field>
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

        <Field label={isEdit ? "Redefinir senha" : "Senha"} optional={isEdit} required={!isEdit} error={errors.senhaHash}
          hint={isEdit ? "Deixe em branco para manter a senha atual." : "Mínimo de 6 caracteres."}>
          <div className="input-icon">
            {I.lock({ size: 18 })}
            <input className="input" style={{ paddingLeft: 42, paddingRight: 46 }} type={show ? "text" : "password"} value={f.senhaHash} onChange={(e) => set("senhaHash", e.target.value)} placeholder="••••••••" />
            <button type="button" className="pass-toggle" onClick={() => setShow(!show)} aria-label="Mostrar/ocultar">{(show ? I.eyeOff : I.eye)({ size: 18 })}</button>
          </div>
        </Field>
      </div>

      <div className="sticky-foot">
        <div className="spacer" />
        <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button variant="primary" icon={I.check} onClick={submit}>{isEdit ? "Salvar alterações" : "Cadastrar administrador"}</Button>
      </div>
    </div>
  );
}
