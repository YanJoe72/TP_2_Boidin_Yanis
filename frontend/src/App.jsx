import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import userService from "./services/userService";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (!success) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setSuccess("");
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [success]);

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");
      const response = await userService.getAll();
      setUsers(response.data.data);
    } catch (requestError) {
      setError("Impossible de charger les utilisateurs. Verifie que l'API backend est lancee.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(data) {
    try {
      setIsSubmitting(true);
      setError("");
      const response = await userService.create(data);
      setUsers((currentUsers) => [...currentUsers, response.data.data]);
      setSuccess("Utilisateur cree !");
    } catch (requestError) {
      const apiMessage = requestError.response?.data?.message;
      setError(apiMessage || "Erreur lors de la creation de l'utilisateur.");
      throw requestError;
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSubmitUser(data) {
    if (selectedUser) {
      try {
        setIsSubmitting(true);
        setError("");
        const response = await userService.update(selectedUser._id, data);
        setUsers((currentUsers) =>
          currentUsers.map((user) => (user._id === selectedUser._id ? response.data.data : user))
        );
        setSelectedUser(null);
        setSuccess("Utilisateur mis a jour !");
      } catch (requestError) {
        const apiMessage = requestError.response?.data?.message;
        setError(apiMessage || "Erreur lors de la mise a jour de l'utilisateur.");
        throw requestError;
      } finally {
        setIsSubmitting(false);
      }

      return;
    }

    await handleCreate(data);
  }

  async function handleDelete(id) {
    const shouldDelete = window.confirm("Confirmer la suppression de cet utilisateur ?");

    if (!shouldDelete) {
      return;
    }

    try {
      setError("");
      await userService.remove(id);
      setUsers((currentUsers) => currentUsers.filter((user) => user._id !== id));
    } catch (requestError) {
      const apiMessage = requestError.response?.data?.message;
      setError(apiMessage || "Erreur lors de la suppression de l'utilisateur.");
    }
  }

  function handleEdit(user) {
    setError("");
    setSelectedUser(user);
  }

  function handleCancelEdit() {
    setSelectedUser(null);
  }

  const filteredUsers = users.filter((user) => {
    if (filterRole === "all") {
      return true;
    }

    return user.role === filterRole;
  });

  return (
    <div className="app-shell">
      <div className="app-frame">
        {success ? <p className="banner banner--success">{success}</p> : null}

        <section className="filters" aria-label="Filtres utilisateurs">
          <span className="filters__label">Tri rapide</span>
          {[
            { label: "Tous", value: "all" },
            { label: "Admin", value: "admin" },
            { label: "User", value: "user" }
          ].map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setFilterRole(filter.value)}
              className={`filter-chip ${filterRole === filter.value ? "is-active" : ""}`}
            >
              {filter.label}
            </button>
          ))}
        </section>

        <div className="content-grid">
          <UserForm
            onSubmit={handleSubmitUser}
            isSubmitting={isSubmitting}
            selectedUser={selectedUser}
            onCancelEdit={handleCancelEdit}
          />
          <UserList
            users={filteredUsers}
            loading={loading}
            error={error}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
