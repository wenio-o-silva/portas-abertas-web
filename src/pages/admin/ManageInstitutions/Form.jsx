import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Button, Field, Input, Textarea, Select, Toggle, StatusPill } from '../../../components/UI';
import { PA } from '../../../mockData';

const SOCIAL_TYPES = ["Instagram", "Facebook", "WhatsApp", "YouTube", "LinkedIn", "Site/Blog", "Outro"];

function blank() {
  return { name: "", area_of_activity: "", description: "", services: [],
    phone: "", email: "", website: "",
    cep: "", street: "", number: "", neighborhood: "", city: "", state: "PR",
    social: [], status: "ativo", validated: true };
}

export const InstitutionForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEdit = !!id;
  
  const existing = isEdit ? PA.INSTITUTIONS.find(i => i.id === Number(id)) : null;
  const fromRequest = location.state?.fromRequest;

  const [f, setF] = useState(() => existing ? JSON.parse(JSON.stringify(existing)) : (fromRequest || blank()));
  const [errors, setErrors] = useState({});
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  function toggleService(s) {
    set("services", f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s]);
  }
  function addSocial() { set("social", [...f.social, { type: "Instagram", link: "" }]); }
  function updSocial(i, k, v) { const s = [...f.social]; s[i] = { ...s[i], [k]: v }; set("social", s); }
  function rmSocial(i) { set("social", f.social.filter((_, x) => x !== i)); }

  function validate() {
    const e = {};
    if (!f.name.trim()) e.name = "Informe o nome da instituição.";
    if (!f.area_of_activity) e.area_of_activity = "Selecione a área de atuação.";
    if (!f.description.trim()) e.description = "A descrição é obrigatória.";
    if (!f.city.trim()) e.city = "Informe a cidade.";
    if (!f.state.trim()) e.state = "UF é obrigatória.";
    if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = "E-mail inválido.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit() {
    if (!validate()) {
      const first = document.querySelector(".field.invalid");
      if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    navigate("/admin/institutions");
  }

  const onCancel = () => navigate("/admin/institutions");

  return (
    <div className="content-narrow form-page">
      <button className="back-link" onClick={onCancel}>{I.arrowLeft({ size: 16 })} Voltar para instituições</button>
      <div className="form-head">
        <div>
          <h2 className="page-title">{isEdit ? "Editar instituição" : "Nova instituição"}</h2>
          <p className="page-sub">{isEdit ? `Atualize os dados de "${existing?.name}".` : fromRequest ? "Revise os dados importados da solicitação antes de publicar." : "Preencha as informações para publicar a instituição no catálogo público."}</p>
        </div>
        {isEdit && <span className="mono muted" style={{ fontSize: 13 }}>#{String(existing?.id).padStart(3, "0")}</span>}
      </div>

      {fromRequest && (
        <div className="banner-info">
          {I.info({ size: 18 })}
          <span>Dados pré-preenchidos a partir da solicitação <strong>“{fromRequest.institution_name}”</strong>. Confira e complemente os campos antes de salvar.</span>
        </div>
      )}

      {Object.keys(errors).length > 0 && (
        <div className="banner-error" role="alert">
          {I.alert({ size: 18 })}
          <span>Há {Object.keys(errors).length} campo(s) obrigatório(s) pendente(s). Verifique os itens destacados em vermelho.</span>
        </div>
      )}

      <section className="form-section">
        <div className="fs-head"><h3>Informações básicas</h3><p>Nome, área de atuação e descrição institucional exibidos no catálogo.</p></div>
        <div className="fs-body">
          <Field label="Nome da instituição" required error={errors.name}>
            <Input value={f.name} maxLength={200} onChange={(e) => set("name", e.target.value)} placeholder="Ex.: Instituto Caminhar" />
          </Field>
          <Field label="Área de atuação" required error={errors.area_of_activity} hint="Principal foco de neurodesenvolvimento atendido.">
            <Select value={f.area_of_activity} onChange={(e) => set("area_of_activity", e.target.value)}>
              <option value="">Selecione…</option>
              {PA.AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
            </Select>
          </Field>
          <Field label="Descrição" required error={errors.description} hint={`${f.description.length}/600 caracteres`}>
            <Textarea value={f.description} maxLength={600} rows={4} onChange={(e) => set("description", e.target.value)} placeholder="Descreva os serviços, o público atendido e a abordagem da instituição…" />
          </Field>
        </div>
      </section>

      <section className="form-section">
        <div className="fs-head"><h3>Tipos de atendimento</h3><p>Selecione os serviços oferecidos. Aparecem como filtros no catálogo público.</p></div>
        <div className="fs-body">
          <Field label="Serviços prestados" optional>
            <div className="chips">
              {PA.SERVICES.map((s) => (
                <button type="button" key={s} className={"chip " + (f.services.includes(s) ? "on" : "")} onClick={() => toggleService(s)}>
                  {f.services.includes(s) && I.check({ size: 14 })}{s}
                </button>
              ))}
            </div>
          </Field>
          {f.services.length > 0 && <span className="hint">{f.services.length} serviço(s) selecionado(s).</span>}
        </div>
      </section>

      <section className="form-section">
        <div className="fs-head"><h3>Contato</h3><p>Canais para que o público entre em contato direto com a instituição.</p></div>
        <div className="fs-body">
          <div className="grid-2">
            <Field label="Telefone" optional><Input value={f.phone} icon={I.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(43) 99999-0000" /></Field>
            <Field label="E-mail" optional error={errors.email}><Input value={f.email} icon={I.mail} onChange={(e) => set("email", e.target.value)} placeholder="contato@instituicao.org" /></Field>
          </div>
          <Field label="Site" optional><Input value={f.website} icon={I.globe} onChange={(e) => set("website", e.target.value)} placeholder="instituicao.org.br" /></Field>
        </div>
      </section>

      <section className="form-section">
        <div className="fs-head"><h3>Localização</h3><p>Endereço usado para os filtros de cidade e exibição no mapa do catálogo.</p></div>
        <div className="fs-body">
          <div className="grid-3">
            <Field label="CEP" optional><Input value={f.cep} onChange={(e) => set("cep", e.target.value)} placeholder="86300-000" /></Field>
            <Field label="Cidade" required error={errors.city} className="col-span-2-of-3"><Input value={f.city} icon={I.pin} onChange={(e) => set("city", e.target.value)} placeholder="Cornélio Procópio" /></Field>
          </div>
          <div className="grid-addr">
            <Field label="Rua" optional><Input value={f.street} onChange={(e) => set("street", e.target.value)} placeholder="Av. Paraná" /></Field>
            <Field label="Nº" optional><Input value={f.number} onChange={(e) => set("number", e.target.value)} placeholder="1244" /></Field>
            <Field label="Bairro" optional><Input value={f.neighborhood} onChange={(e) => set("neighborhood", e.target.value)} placeholder="Centro" /></Field>
            <Field label="UF" required error={errors.state}>
              <Select value={f.state} onChange={(e) => set("state", e.target.value)}>
                {PA.BR_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </Select>
            </Field>
          </div>
        </div>
      </section>

      <section className="form-section">
        <div className="fs-head"><h3>Redes sociais</h3><p>Perfis e canais digitais da instituição. Adicione quantos forem necessários.</p></div>
        <div className="fs-body">
          {f.social.length === 0 && <p className="hint" style={{ margin: 0 }}>Nenhuma rede social adicionada.</p>}
          {f.social.map((s, i) => (
            <div className="social-row" key={i}>
              <Select value={s.type} onChange={(e) => updSocial(i, "type", e.target.value)} style={{ width: 160 }}>
                {SOCIAL_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </Select>
              <input className="input" value={s.link} onChange={(e) => updSocial(i, "link", e.target.value)} placeholder="instagram.com/instituicao" />
              <button className="iconbtn danger" onClick={() => rmSocial(i)} aria-label="Remover">{I.trash({ size: 18 })}</button>
            </div>
          ))}
          <div><Button variant="subtle" size="sm" icon={I.plus} onClick={addSocial}>Adicionar rede social</Button></div>
        </div>
      </section>

      <section className="form-section">
        <div className="fs-head"><h3>Moderação e visibilidade</h3><p>Controle se a instituição aparece publicamente no catálogo.</p></div>
        <div className="fs-body">
          <div className="mod-row">
            <div>
              <div className="mod-title">Visível no catálogo público</div>
              <div className="hint">Quando ativa, a instituição aparece nas buscas dos usuários (RN02).</div>
            </div>
            <div className="row" style={{ gap: 10 }}>
              <StatusPill value={f.status} />
              <Toggle on={f.status === "ativo"} onChange={(v) => set("status", v ? "ativo" : "inativo")} label="Visibilidade" />
            </div>
          </div>
          <hr className="divider" />
          <div className="mod-row">
            <div>
              <div className="mod-title">Validada por administrador</div>
              <div className="hint">Confirma que os dados foram conferidos pela equipe.</div>
            </div>
            <Toggle on={f.validated} onChange={(v) => set("validated", v)} label="Validada" />
          </div>
        </div>
      </section>

      <div className="sticky-foot">
        <span className="muted" style={{ flex: 1, fontSize: 13 }}>{I.lock({ size: 14 })} Campos com <span className="req" style={{ color: "var(--red)", fontWeight: 800 }}>*</span> são obrigatórios</span>
        <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button variant="primary" icon={I.check} onClick={submit}>{isEdit ? "Salvar alterações" : fromRequest ? "Publicar instituição" : "Cadastrar instituição"}</Button>
      </div>
    </div>
  );
};
