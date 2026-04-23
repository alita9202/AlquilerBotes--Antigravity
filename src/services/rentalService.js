import { supabase } from '../lib/supabase';
import { calcularMonto } from './feeCalculator';

/**
 * Registra un nuevo alquiler en la tabla real 'alquileres'.
 * El trigger de la base de datos se encargará de poner el bote en OCUPADO.
 */
export const iniciarAlquiler = async (idBote, nombreCliente) => {
    const { data, error } = await supabase
        .from('alquileres')
        .insert([{ 
            id_bote: idBote, 
            nombre_cliente: nombreCliente,
            hora_inicio: new Date().toISOString()
        }])
        .select()
        .single();

    if (error) {
        console.error('Error al registrar alquiler:', error.message);
        throw error;
    }

    return data;
};

/**
 * Obtiene los alquileres que aún no han sido finalizados.
 */
export const obtenerAlquileresActivos = async () => {
    const { data, error } = await supabase
        .from('alquileres')
        .select('*, botes(nombre, tipo)')
        .is('hora_fin', null)
        .order('hora_inicio', { ascending: false });

    if (error) {
        console.error('Error al obtener alquileres activos:', error.message);
        throw error;
    }

    return data;
};

/**
 * Finaliza un alquiler actualizando hora_fin y monto_total.
 * El trigger de la base de datos se encargará de:
 * 1. Poner el bote en LIBRE.
 * 2. Generar el recibo en la tabla 'recibos'.
 */
export const finalizarAlquiler = async (idAlquiler, horaFin, montoTotal) => {
    const { data, error } = await supabase
        .from('alquileres')
        .update({ 
            hora_fin: horaFin, 
            monto_total: montoTotal 
        })
        .eq('id_alquiler', idAlquiler)
        .select('*, botes(nombre, tipo)')
        .single();

    if (error) {
        console.error('Error al finalizar alquiler:', error.message);
        throw error;
    }

    return data;
};

/**
 * Obtiene el reporte de alquileres finalizados para una fecha específica (por defecto hoy).
 */
export const obtenerReporteDelDia = async (fecha = new Date().toISOString().split('T')[0]) => {
    const startOfDay = `${fecha}T00:00:00.000Z`;
    const endOfDay = `${fecha}T23:59:59.999Z`;

    const { data, error } = await supabase
        .from('alquileres')
        .select('*, botes(nombre, tipo)')
        .not('hora_fin', 'is', null)
        .gte('hora_fin', startOfDay)
        .lte('hora_fin', endOfDay)
        .order('hora_fin', { ascending: false });

    if (error) {
        console.error('Error al obtener reporte del día:', error.message);
        throw error;
    }

    return data;
};
