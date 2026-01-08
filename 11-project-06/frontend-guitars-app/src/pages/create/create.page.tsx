


import { useForm } from 'react-hook-form';
import { useState } from 'react';

interface formData {
    name: string;
    description: string;
    price: number;
    image: string;
}


const CreatePage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<formData>();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');

  const handleImageChange = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFileName(file.name);
    }
  };

  const onSubmit = async (_data: any) => {
    setIsLoading(true);
    try {
      // Add your form submission logic here
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>

      { /* Main Content */ }
      <main className="container-xl mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h2 className="text-center mb-4">Crear Nueva Guitarra</h2>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Nombre</label>
              <input
                type="text"
                
                id="name"
                {...register('name', {
                  required: 'El nombre es requerido',
                  minLength: {
                    value: 2,
                    message: 'El nombre debe tener al menos 2 caracteres'
                  }
                })}
              />
              {errors.name && (<div className="invalid-feedback">{errors.name.message}</div>)}
              
            </div>

            <div className="mb-3">
              <label htmlFor="image" className="form-label">Imagen</label>
              <input
                type="file"
               
                id="image"
                accept="image/*"
                {...register('image', {
                  required: 'La imagen es requerida',
                  onChange: handleImageChange
                })}
              />
              {selectedFileName && (
                <small className="text-muted">Archivo seleccionado: {selectedFileName}</small>
              )}
              {errors.image && (
                <div className="invalid-feedback">{errors.image.message}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="description" className="form-label">Descripción</label>
              <textarea
                
                id="description"
                rows={4}
                {...register('description', {
                  required: 'La descripción es requerida',
                  minLength: {
                    value: 10,
                    message: 'La descripción debe tener al menos 10 caracteres'
                  }
                })}
              />
             
            </div>

            <div className="mb-3">
              <label htmlFor="price" className="form-label">Precio</label>
              <input
                type="number"
              
                id="price"
                min="0"
                step="0.01"
                {...register('price', {
                  required: 'El precio es requerido',
                  min: {
                    value: 0,
                    message: 'El precio debe ser mayor o igual a 0'
                  },
                  valueAsNumber: false
                })}
              />
              
            </div>

            <div className="d-grid gap-2">
              <button
                type="submit"
                className="btn btn-dark py-3"
                disabled={isLoading}
              >
                Crear Guitarra
              </button>
              <button
                type="button"
                className="btn btn-secondary py-3"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>

    </>
  );
};

export { CreatePage };
    function register(arg0: string, arg1: { required: string; min: { value: number; message: string; }; valueAsNumber: boolean; }): import("react/jsx-runtime").JSX.IntrinsicAttributes & import("react").ClassAttributes<HTMLInputElement> & import("react").InputHTMLAttributes<HTMLInputElement> {
        throw new Error("Function not implemented.");
    }

