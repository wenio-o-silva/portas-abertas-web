import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons as I } from '../../../components/Icons';
import { Button, Field, Input, Textarea, Select } from '../../../components/UI';
import { AREAS, SERVICES, BR_STATES } from '../../../mockData';
import { institutionService } from '../../../services/institutionService';

const SOCIAL_TYPES = ["Instagram", "Facebook", "WhatsApp", "YouTube", "LinkedIn", "Site/Blog", "Outro"];

function blank() {
  return { 
    nome: "", cnpj: "", area_of_activity: "", descricao: "", servicos: [],
    contato: { telefone: "", email: "", site: "", instagram: "", facebook: "" },
    endereco: { cep: "", logradouro: "", numero: "", bairro: "", cidade: "", estado: "PR", pais: "Brasil" },
    social: [], status: "pendente", validated: false 
  };
}

export const RegistrationRequest = () => {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [f, setF] = useState(blank());
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const setNested = (group, k, v) => setF((p) => ({ ...p, [group]: { ...(p[group] || {}), [k]: v } }));

  function toggleService(s) {
    const srvs = f.servicos || [];
    set("servicos", srvs.includes(s) ? srvs.filter((x) => x !== s) : [...srvs, s]);
  }
  function addSocial() { set("social", [...(f.social || []), { type: "Instagram", link: "" }]); }
  function updSocial(i, k, v) { const s = [...(f.social || [])]; s[i] = { ...s[i], [k]: v }; set("social", s); }
  function rmSocial(i) { set("social", (f.social || []).filter((_, x) => x !== i)); }

  function validate() {
    const e = {};
    if (!f.nome?.trim()) e.nome = "Informe o nome da instituição.";
    if (!f.area_of_activity) e.area_of_activity = "Selecione a área de atuação.";
    if (!f.descricao?.trim()) e.descricao = "A descrição é obrigatória.";
    if (!f.endereco?.cidade?.trim()) e.cidade = "Informe a cidade.";
    if (!f.endereco?.estado?.trim()) e.estado = "UF é obrigatória.";
    if (f.contato?.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.contato.email)) e.email = "E-mail inválido.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit() {
    if (!validate()) {
      const first = document.querySelector(".field.invalid");
      if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    
    // Tratamento dos servicos: a API usa array de strings "servicos", o form salva em servicos. A area vai como primeiro serviço se a API não tem campo 'area_of_activity'.
    // Baseado no body: nome, cnpj, descricao, status, servicos, contato, endereco.
    const finalServicos = Array.from(new Set([f.area_of_activity, ...(f.servicos || [])]));

    const payload = {
      ...f,
      servicos: finalServicos,
      status: "pendente", // força status para não aprovar automaticamente
      endereco: {
        ...f.endereco,
        numero: f.endereco?.numero ? parseInt(f.endereco.numero, 10) : null
      }
    };
    
    // Deleta os extras que a API não entende
    delete payload.social;
    delete payload.area_of_activity;
    delete payload.validated;

    setIsSubmitting(true);
    try {
      await institutionService.create(payload);
      setDone(true);
      window.scrollTo({ top: 0 });
    } catch (err) {
      alert("Erro ao enviar cadastro: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (done) {
    return (
      <main className="reg-success-wrap">
        <div className="reg-success">
          <span className="rs-ico">{I.checkCircle({ size: 40 })}</span>
          <span className="rs-badge">Cadastro recebido</span>
          <h1>Cadastro enviado com sucesso!</h1>
          <p>Nossa equipe irá analisar as informações{f.nome ? <> de <strong>“{f.nome}”</strong></> : null} e entrará em contato em breve para validar mais detalhes sobre a instituição.</p>
          <div className="rs-actions">
            <button className="hh-btn primary" onClick={() => navigate("/")}>{I.arrowLeft({ size: 17 })} Voltar ao início</button>
            <button className="hh-btn ghost" onClick={() => navigate("/catalogo")}>{I.search({ size: 17 })} Ver instituições</button>
          </div>
          <div className="rs-note">{I.info({ size: 15 })}<span>Você pode receber um contato por e-mail ou telefone para confirmar os dados antes da publicação no catálogo.</span></div>
        </div>
      </main>
    );
  }

  return (
    <main className="reg-page" style={{ backgroundColor: '#ead6fc', minHeight: 'calc(100vh - 82px)', padding: '60px 0 80px' }}>
      <div className="reg-form">
        <button className="back-link" onClick={() => navigate("/")}>{I.arrowLeft({ size: 16 })} Voltar</button>
        <div className="form-head">
          <div>
            <h2 className="page-title">Nova instituição</h2>
            <p className="page-sub">Preencha as informações para solicitar a inclusão da instituição no catálogo público. Após enviar, a equipe irá validar os dados.</p>
          </div>
        </div>

        {Object.keys(errors).length > 0 && (
          <div className="banner-error" role="alert">
            {I.alert({ size: 18 })}
            <span>Há {Object.keys(errors).length} campo(s) obrigatório(s) pendente(s). Verifique os itens destacados em vermelho.</span>
          </div>
        )}

        <section className="form-section">
          <div className="fs-head"><h3>Informações básicas</h3><p>Nome, área de atuação e descrição institucional exibidos no catálogo.</p></div>
          <div className="fs-body">
            <Field label="Nome da instituição" required error={errors.nome}>
              <Input value={f.nome || ""} maxLength={200} onChange={(e) => set("nome", e.target.value)} placeholder="Ex.: Instituto Caminhar" />
            </Field>
            <Field label="CNPJ" optional>
              <Input value={f.cnpj || ""} onChange={(e) => set("cnpj", e.target.value)} placeholder="00.000.000/0000-00" />
            </Field>
            <Field label="Área de atuação (Principal)" required error={errors.area_of_activity} hint="Principal foco de neurodesenvolvimento atendido.">
              <Select value={f.area_of_activity || ""} onChange={(e) => set("area_of_activity", e.target.value)}>
                <option value="">Selecione…</option>
                {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
              </Select>
            </Field>
            <Field label="Descrição" required error={errors.descricao} hint={`${(f.descricao || "").length}/600 caracteres`}>
              <Textarea value={f.descricao || ""} maxLength={600} rows={4} onChange={(e) => set("descricao", e.target.value)} placeholder="Descreva os serviços, o público atendido e a abordagem da instituição…" />
            </Field>
          </div>
        </section>

        <section className="form-section">
          <div className="fs-head"><h3>Tipos de atendimento extras</h3><p>Selecione outros serviços oferecidos. Aparecem como filtros no catálogo público.</p></div>
          <div className="fs-body">
            <Field label="Serviços prestados" optional>
              <div className="chips">
                {SERVICES.map((s) => (
                  <button type="button" key={s} className={"chip " + ((f.servicos || []).includes(s) ? "on" : "")} onClick={() => toggleService(s)}>
                    {(f.servicos || []).includes(s) && I.check({ size: 14 })}{s}
                  </button>
                ))}
              </div>
            </Field>
            {(f.servicos || []).length > 0 && <span className="hint">{(f.servicos || []).length} serviço(s) selecionado(s).</span>}
          </div>
        </section>

        <section className="form-section">
          <div className="fs-head"><h3>Contato</h3><p>Canais para que o público entre em contato direto com a instituição.</p></div>
          <div className="fs-body">
            <div className="grid-2">
              <Field label="Telefone" optional><Input value={f.contato?.telefone || ""} icon={I.phone} onChange={(e) => setNested("contato", "telefone", e.target.value)} placeholder="(43) 99999-0000" /></Field>
              <Field label="E-mail" optional error={errors.email}><Input value={f.contato?.email || ""} icon={I.mail} onChange={(e) => setNested("contato", "email", e.target.value)} placeholder="contato@instituicao.org" /></Field>
            </div>
            <Field label="Site" optional><Input value={f.contato?.site || ""} icon={I.globe} onChange={(e) => setNested("contato", "site", e.target.value)} placeholder="instituicao.org.br" /></Field>
            <Field label="Instagram" optional><Input value={f.contato?.instagram || ""} icon={I.globe} onChange={(e) => setNested("contato", "instagram", e.target.value)} placeholder="@instituicao" /></Field>
            <Field label="Facebook" optional><Input value={f.contato?.facebook || ""} icon={I.globe} onChange={(e) => setNested("contato", "facebook", e.target.value)} placeholder="instituicao" /></Field>
          </div>
        </section>

        <section className="form-section">
          <div className="fs-head"><h3>Localização</h3><p>Endereço usado para os filtros de cidade e exibição no mapa do catálogo.</p></div>
          <div className="fs-body">
            <div className="grid-3">
              <Field label="CEP" optional><Input value={f.endereco?.cep || ""} onChange={(e) => setNested("endereco", "cep", e.target.value)} placeholder="86300-000" /></Field>
              <Field label="Cidade" required error={errors.cidade} className="col-span-2-of-3"><Input value={f.endereco?.cidade || ""} icon={I.pin} onChange={(e) => setNested("endereco", "cidade", e.target.value)} placeholder="Cornélio Procópio" /></Field>
            </div>
            <div className="grid-addr">
              <Field label="Logradouro" optional><Input value={f.endereco?.logradouro || ""} onChange={(e) => setNested("endereco", "logradouro", e.target.value)} placeholder="Av. Paraná" /></Field>
              <Field label="Nº" optional><Input value={f.endereco?.numero || ""} onChange={(e) => setNested("endereco", "numero", e.target.value)} placeholder="1244" /></Field>
              <Field label="Bairro" optional><Input value={f.endereco?.bairro || ""} onChange={(e) => setNested("endereco", "bairro", e.target.value)} placeholder="Centro" /></Field>
              <Field label="UF" required error={errors.estado}>
                <Select value={f.endereco?.estado || "PR"} onChange={(e) => setNested("endereco", "estado", e.target.value)}>
                  {BR_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </Select>
              </Field>
            </div>
          </div>
        </section>

        <div className="reg-foot">
          <div className="reg-foot-note">
            {I.lock({ size: 14 })}
            <span>Campos com <b style={{color: '#ff3d6e'}}>*</b> são obrigatórios</span>
          </div>
          <div className="reg-foot-actions">
            <Button variant="ghost" onClick={() => navigate(-1)}>Cancelar</Button>
            <Button variant="primary" icon={I.check} onClick={submit} disabled={isSubmitting}>{isSubmitting ? "Enviando..." : "Enviar cadastro"}</Button>
          </div>
        </div>
      </div>
    </main>
  );
};
