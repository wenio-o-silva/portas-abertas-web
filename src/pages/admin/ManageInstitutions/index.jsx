import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Topbar } from '../../../components/AdminLayout';
import { InstitutionsList } from './InstitutionsList';
import { InstitutionView } from './InstitutionView';
import { InstitutionForm } from './InstitutionForm';
import { institutionService } from '../../../services/institutionService';

export function ManageInstitutions() {
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function fetchInstitutions() {
    setLoading(true);
    try {
      const data = await institutionService.getAllAdmin();
      setInstitutions(data);
    } catch (e) {
      console.error(e);
      alert('Erro ao carregar instituições');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInstitutions();
  }, []);

  async function toggleInstStatus(inst) {
    const next = inst.status === "ativo" ? "inativo" : "ativo";
    try {
      await institutionService.update(inst.uuid, { status: next });
      await fetchInstitutions();
    } catch (e) {
      alert("Erro ao alterar status");
    }
  }

  async function deleteInst(inst) {
    if (window.confirm(`Excluir ${inst.nome}? Esta ação não pode ser desfeita.`)) {
      try {
        await institutionService.delete(inst.uuid);
        await fetchInstitutions();
        navigate('/admin/institutions');
      } catch (e) {
        alert("Erro ao excluir");
      }
    }
  }

  async function saveInst(f, isEdit) {
    try {
      if (isEdit) {
        await institutionService.update(f.uuid, f);
        await fetchInstitutions();
        navigate(`/admin/institutions/${f.uuid}`);
      } else {
        const created = await institutionService.create(f);
        await fetchInstitutions();
        navigate(`/admin/institutions/${created.uuid}`);
      }
    } catch (e) {
      alert("Erro ao salvar instituição");
    }
  }

  return (
    <>
      <Topbar title="Instituições" sub="Gerencie o catálogo de instituições cadastradas" kicker="Catálogo" />
      <main className="content scroll">
        {loading ? <div style={{ padding: 20 }}>Carregando...</div> : (
          <Routes>
            <Route path="/" element={<InstitutionsList institutions={institutions} onToggleStatus={toggleInstStatus} onDelete={deleteInst} />} />
            <Route path="/new" element={<InstitutionForm onSave={saveInst} onCancel={() => navigate('/admin/institutions')} />} />
            <Route path="/:id/edit" element={<InstitutionForm institutions={institutions} isEdit onSave={saveInst} onCancel={() => navigate(-1)} />} />
            <Route path="/:id" element={<InstitutionView institutions={institutions} onToggleStatus={toggleInstStatus} onDelete={deleteInst} />} />
          </Routes>
        )}
      </main>
    </>
  );
}
