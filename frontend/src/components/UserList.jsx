import UserCard from "./UserCard";

function UserList({ users, loading, error, onDelete, onEdit }) {
  if (loading) {
    return <p className="list-state">Chargement des utilisateurs...</p>;
  }

  if (error) {
    return <p className="error-banner">{error}</p>;
  }

  if (users.length === 0) {
    return <p className="empty-state">Aucun utilisateur</p>;
  }

  return (
    <section className="panel list-panel">
      <div className="list-panel__header">
        <div>
          <h2 className="list-panel__title">Fiches utilisateurs</h2>
          <p className="list-panel__meta">{users.length} profil(s) visible(s)</p>
        </div>
      </div>
      <div className="user-grid">
        {users.map((user) => (
          <UserCard key={user._id} user={user} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </div>
    </section>
  );
}

export default UserList;
