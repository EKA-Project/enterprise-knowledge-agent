import { useNavigate } from "react-router-dom";
import DepartmentManagementTab from "./DepartmentManagementTab.jsx";
import DepartmentFormModal from "./DepartmentFormModal";
import DepartmentAssignLeadModal from "./DepartmentAssignLeadModal.jsx";
import DepartmentDeleteModal from "./DepartmentDeleteModal.jsx";
import {
  assignManager,
  updateDepartment,
  createDepartment,
  deleteDepartment,
} from "../../../services/departmentService.js";
import { updateUser } from "../../../services/userService.js";
import { ROLE_LABELS } from "../OrganizationData";

export default function DepartmentPage({
  departments,
  rawUsers,
  getLead,
  modal,
  setModal,
  closeModal,
  finish,
  fail,
}) {
  const navigate = useNavigate();
  const activeDept = modal?.dept;

  // Who the service will accept as this department's manager.
  const managerCandidates = (dept) =>
  rawUsers
    .filter((u) => u.role !== "admin" && u.departmentId === dept.id && u.status === "active" && u.id !== dept.managerId)
    .map((u) => ({ ...u, role: ROLE_LABELS[u.role], department: dept.name }));

  const openDeptModal = (type, id) => setModal({ type, dept: departments.find((d) => d.id === id) });

  const handleCreate = async (data) => {
    try {
      await createDepartment(data);
      finish(`🏢 Department "${data.name}" created successfully!`);
    } catch (e) {
      fail(e);
    }
  };
  const handleEdit = async (id, data) => {
    try {
      await updateDepartment(id, data);
      finish(`✏️ Updated department "${data.name}"`);
    } catch (e) {
      fail(e);
    }
  };
  const handleAssign = async (dept, userId) => {
  const next = rawUsers.find((u) => u.id === userId);
  const wasManager = next.role === "manager";
  // Everyone else in this department who still holds the manager role: the old lead
  // plus any strays. Managers who lead a different department are left alone.
  const toDemote = rawUsers.filter(
    (u) =>
      u.departmentId === dept.id &&
      u.role === "manager" &&
      u.id !== userId &&
      !departments.some((d) => d.managerId === u.id && d.id !== dept.id),
  );
  try {
    if (!wasManager) await updateUser(userId, { role: "manager" });
    try {
      await assignManager(dept.id, userId);
    } catch (e) {
      // put the promoted person back, so the department never ends up with two managers
      if (!wasManager) await updateUser(userId, { role: "employee" }).catch(() => {});
      throw e;
    }
    for (const u of toDemote) await updateUser(u.id, { role: "employee" });
    finish(`👤 ${next.name} is now the manager of ${dept.name}`);
  } catch (e) {
    fail(e);
  }
};
  const handleDelete = async (dept, moveToId) => {
    try {
      const { movedUsers, movedDocuments } = await deleteDepartment(dept.id, moveToId);
      const moved = movedUsers || movedDocuments ? ` (${movedUsers} member(s), ${movedDocuments} document(s) moved)` : "";
      finish(`🗑️ Deleted department "${dept.name}"${moved}`, "info");
    } catch (e) {
      fail(e);
    }
  };

  return (
    <>
      <DepartmentManagementTab
        departments={departments}
        getLead={getLead}
        onCreate={() => setModal({ type: "create" })}
        onEdit={(id) => openDeptModal("edit", id)}
        onDelete={(id) => openDeptModal("delete", id)}
        onReassign={(id) => openDeptModal("assign", id)}
        onViewDocs={(dept) => navigate("/documents", { state: { department: dept.name } })}
      />

      {modal?.type === "create" && (
        <DepartmentFormModal mode="create" onClose={closeModal} onSubmit={handleCreate} />
      )}
      {modal?.type === "edit" && activeDept && (
        <DepartmentFormModal
          mode="edit"
          initial={activeDept}
          onClose={closeModal}
          onSubmit={(data) => handleEdit(activeDept.id, data)}
        />
      )}
      {modal?.type === "assign" && activeDept && (
        <DepartmentAssignLeadModal
          dept={activeDept}
          currentLead={getLead(activeDept.managerId)}
          members={managerCandidates(activeDept)}
          onClose={closeModal}
          onConfirm={(memberId) => handleAssign(activeDept, memberId)}
        />
      )}
      {modal?.type === "delete" && activeDept && (
        <DepartmentDeleteModal
          dept={activeDept}
          lead={getLead(activeDept.managerId)}
          targets={departments.filter((d) => d.id !== activeDept.id)}
          onClose={closeModal}
          onConfirm={(moveToId) => handleDelete(activeDept, moveToId)}
        />
      )}
    </>
  );
}