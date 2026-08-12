import { useState } from 'react';

const emptyForm = {
  title: '',
  description: '',
  ingredients: '',
  steps: '',
  prepTime: '',
  image: '',
  category: 'Postres',
};

function UsuarioView({ user, recipes = [], onCreateRecipe, savingRecipe = false }) {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!onCreateRecipe) {
      return;
    }

    const result = await onCreateRecipe(form);

    if (result?.success) {
      setForm(emptyForm);
    }
  };

  return (
    <div className="dashboard-grid" id="usuario-view">
      <section className="panel profile-panel" id="perfil">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Perfil</p>
            <h2>Tu información</h2>
          </div>
          <span className="panel-badge">Activo</span>
        </div>

        <div className="profile-summary">
          <div className="avatar-circle">{user.nombre?.slice(0, 1)?.toUpperCase()}</div>
          <div>
            <strong>{user.nombre}</strong>
            <p>{user.email}</p>
            <p className="muted-copy">Aquí luego puedes editar nombre, foto y descripción.</p>
          </div>
        </div>

        <div className="profile-data-grid">
          <article>
            <span>Nombre</span>
            <strong>{user.nombre}</strong>
          </article>
          <article>
            <span>Email</span>
            <strong>{user.email}</strong>
          </article>
        </div>
      </section>

      <section className="panel recipe-panel" id="crear-receta">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Crear receta</p>
            <h2>Publica una nueva preparación</h2>
          </div>
          <span className="panel-badge soft">Nuevo</span>
        </div>

        <form className="recipe-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Título
              <input name="title" value={form.title} onChange={handleChange} className="dashboard-input" placeholder="Pastel de vainilla" />
            </label>
            <label>
              Tiempo
              <input name="prepTime" value={form.prepTime} onChange={handleChange} className="dashboard-input" placeholder="45 min" />
            </label>
          </div>

          <div className="form-row">
            <label>
              Categoría
              <input name="category" value={form.category} onChange={handleChange} className="dashboard-input" placeholder="Postres" />
            </label>
            <label>
              Imagen URL
              <input name="image" value={form.image} onChange={handleChange} className="dashboard-input" placeholder="https://..." />
            </label>
          </div>

          <label>
            Descripción
            <textarea name="description" value={form.description} onChange={handleChange} className="dashboard-input dashboard-textarea" placeholder="Describe la receta en pocas líneas." />
          </label>

          <label>
            Ingredientes
            <textarea name="ingredients" value={form.ingredients} onChange={handleChange} className="dashboard-input dashboard-textarea" placeholder="Harina\nHuevos\nAzúcar" />
          </label>

          <label>
            Pasos
            <textarea name="steps" value={form.steps} onChange={handleChange} className="dashboard-input dashboard-textarea" placeholder="Mezclar\nHornear\nServir" />
          </label>

          <p className="field-hint">Escribe ingredientes y pasos en líneas separadas para que el backend los guarde después.</p>

          <button className="primary-button full-width" type="submit" disabled={savingRecipe}>
            {savingRecipe ? 'Guardando...' : 'Guardar receta'}
          </button>
        </form>
      </section>

      <section className="panel recipes-panel" id="mis-recetas">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Recetas</p>
            <h2>Tu colección reciente</h2>
          </div>
          <span className="panel-badge">{recipes.length}</span>
        </div>

        {recipes.length > 0 ? (
          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <article className="recipe-card" key={recipe.id}>
                <div className="recipe-thumb">
                  {recipe.image ? <img src={recipe.image} alt={recipe.title} /> : <div className="recipe-placeholder" />}
                </div>

                <div className="recipe-card-body">
                  <div className="recipe-card-head">
                    <span className="recipe-chip">{recipe.category || 'Receta'}</span>
                    <span className="recipe-time">{recipe.prepTime || '0 min'}</span>
                  </div>

                  <h3>{recipe.title}</h3>
                  <p>{recipe.description}</p>

                  <div className="recipe-card-footer">
                    <span>{recipe.author || user.nombre}</span>
                    <a href="#usuario-view">Ver detalle</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>Aún no tienes recetas visibles</h3>
            <p>Cuando el backend devuelva datos, aparecerán aquí con imagen, categoría y tiempo de preparación.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default UsuarioView;
