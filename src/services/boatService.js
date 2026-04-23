import { supabase } from '../lib/supabase';

/**
 * Obtiene la flota real de botes desde Supabase.
 * Campos: id_bote, nombre, tipo, estado.
 */
export const getBotes = async () => {
    const { data, error } = await supabase
        .from('botes')
        .select('id_bote, nombre, tipo, estado')
        .order('nombre', { ascending: true });

    if (error) {
        console.error('Error al obtener botes:', error.message);
        throw error;
    }

    return data;
};

