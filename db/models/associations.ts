import Auto from './autos';
import Imagen from './imagenes';

Auto.hasMany(Imagen);
Imagen.belongsTo(Auto);

export {
    Auto,
    Imagen
}