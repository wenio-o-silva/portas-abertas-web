import React, { useState, useEffect, useContext } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Topbar } from '../../../components/AdminLayout';
import { AuthContext } from '../../../contexts/AuthContext';
import { adminService } from '../../../services/adminService';
import { UsersList } from './UsersList';
import { UserForm } from './UserForm';

export function ManageUsers() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext); // We can optionally decode token to get current user if needed, or just mock currentAdmin for now
  const currentAdmin = { id: "mock-id", name: "Você" }; // Mocked current admin since token decode isn't set up yet
  const navigate = useNavigate();

  const loadAdmins = () => {
    adminService.getAll()
      .then(data => {
        setAdmins(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao buscar equipe:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  async function toggleStatus(admin) {
    if (admin.uuid === currentAdmin.id) {
      alert("Você não pode inativar seu próprio acesso.");
      return;
    }
    const next = admin.status === "ativo" ? "inativo" : "ativo";
    try {
      await adminService.update({ uuid: admin.uuid, status: next });
      loadAdmins();
    } catch (err) {
      alert("Erro ao alterar status");
    }
  }

  async function saveUser(f, isEdit) {
    try {
      if (isEdit) {
        await adminService.update(f);
      } else {
        await adminService.create(f);
      }
      loadAdmins();
      navigate('/admin/users');
    } catch (err) {
      alert("Erro ao salvar: " + (err.response?.data?.error || err.message));
    }
  }

  return (
    <>
      <Topbar title="Equipe" sub="Gerencie os administradores da plataforma" kicker="Acesso" />
      <main className="content scroll">
        <Routes>
          <Route path="/" element={<UsersList admins={admins} currentAdmin={currentAdmin} onToggleStatus={toggleStatus} />} />
          <Route path="/new" element={<UserForm admins={admins} onSave={saveUser} onCancel={() => navigate('/admin/users')} />} />
          <Route path="/:id/edit" element={<UserForm admins={admins} isEdit onSave={saveUser} onCancel={() => navigate('/admin/users')} />} />
        </Routes>
      </main>
    </>
  );
}
