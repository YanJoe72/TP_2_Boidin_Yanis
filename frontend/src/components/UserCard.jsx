function UserCard({ user, onDelete, onEdit }) {
  return (
    <article className="user-card">
      <div className="user-card__top">
        <div>
          <h3 className="user-card__name">{user.name}</h3>
          <p className="user-card__email">{user.email}</p>
        </div>
        <span className={`role-badge role-badge--${user.role}`}>{user.role}</span>
      </div>
      <p className="user-card__date">
        Cree le {new Date(user.createdAt).toLocaleDateString("fr-FR")}
      </p>
      <div className="user-card__actions">
        <button type="button" onClick={() => onEdit(user)} className="primary-button">
          Modifier
        </button>
        <button type="button" onClick={() => onDelete(user._id)} className="danger-button">
          Supprimer
        </button>
      </div>
    </article>
  );
}

export default UserCard;
