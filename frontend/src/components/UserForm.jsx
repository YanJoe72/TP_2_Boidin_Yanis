import { useEffect, useState } from "react";

const initialFormData = {
  name: "",
  email: "",
  role: "user"
};

function UserForm({ onSubmit, isSubmitting = false, selectedUser = null, onCancelEdit }) {
  const [formData, setFormData] = useState(initialFormData);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name,
        email: selectedUser.email,
        role: selectedUser.role
      });
      return;
    }

    setFormData(initialFormData);
  }, [selectedUser]);

  useEffect(() => {
    setValidationError("");
  }, [formData]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setValidationError("Les champs name et email sont obligatoires.");
      return;
    }

    try {
      await onSubmit({
        name: formData.name.trim(),
        email: formData.email.trim(),
        role: formData.role
      });
      setFormData(initialFormData);
      setValidationError("");
    } catch (error) {
    }
  }

  return (
    <form onSubmit={handleSubmit} className="panel form-panel">
      <div className="panel__header">
        <div>
          <h2 className="panel__title">{selectedUser ? "Modifier un utilisateur" : "Ajouter un utilisateur"}</h2>
          <p className="panel__subtitle">
            {selectedUser
              ? "Mets a jour les informations existantes puis enregistre."
              : "Renseigne un profil simple avec nom, email et role."}
          </p>
        </div>
        {selectedUser ? (
          <button type="button" onClick={onCancelEdit} className="ghost-button">
            Annuler
          </button>
        ) : null}
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Nom</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Ex. Lea Martin"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="lea.martin@email.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="role">Role</label>
          <select id="role" name="role" value={formData.role} onChange={handleChange}>
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
        </div>
      </div>

      {validationError ? <p className="field-error">{validationError}</p> : null}

      <button type="submit" disabled={isSubmitting} className="primary-button">
        {isSubmitting ? "Envoi..." : selectedUser ? "Mettre a jour" : "Ajouter"}
      </button>
    </form>
  );
}

export default UserForm;
