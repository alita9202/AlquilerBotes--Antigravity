-- Tipos de Estado
CREATE TYPE estado_bote AS ENUM ('LIBRE', 'OCUPADO', 'MANTENIMIENTO');

-- Tabla de Botes
CREATE TABLE botes (
    id_bote UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre TEXT NOT NULL,
    tipo TEXT NOT NULL,
    estado estado_bote NOT NULL DEFAULT 'LIBRE'
);

-- Tabla de Alquileres
CREATE TABLE alquileres (
    id_alquiler UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_bote UUID NOT NULL REFERENCES botes(id_bote),
    nombre_cliente TEXT NOT NULL,
    hora_inicio TIMESTAMPTZ NOT NULL DEFAULT now(),
    hora_fin TIMESTAMPTZ,
    monto_total DECIMAL(10, 2) DEFAULT 0,
    CONSTRAINT check_tiempos CHECK (hora_fin IS NULL OR hora_fin > hora_inicio)
);

-- Tabla de Recibos
CREATE TABLE recibos (
    id_recibo UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_alquiler UUID NOT NULL REFERENCES alquileres(id_alquiler),
    fecha_emision TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Función para actualizar el estado del bote a OCUPADO al iniciar alquiler
CREATE OR REPLACE FUNCTION fn_alquiler_iniciado()
RETURNS TRIGGER AS $$
BEGIN
    -- Verificar si el bote está libre
    IF (SELECT estado FROM botes WHERE id_bote = NEW.id_bote) != 'LIBRE' THEN
        RAISE EXCEPTION 'El bote no está disponible para alquiler.';
    END IF;

    UPDATE botes SET estado = 'OCUPADO' WHERE id_bote = NEW.id_bote;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tg_alquiler_iniciado
BEFORE INSERT ON alquileres
FOR EACH ROW EXECUTE FUNCTION fn_alquiler_iniciado();

-- Función para actualizar el estado del bote a LIBRE y generar recibo al finalizar alquiler
CREATE OR REPLACE FUNCTION fn_alquiler_finalizado()
RETURNS TRIGGER AS $$
BEGIN
    -- Solo actuar cuando se establece hora_fin y antes no lo tenía
    IF NEW.hora_fin IS NOT NULL AND OLD.hora_fin IS NULL THEN
        -- Cambiar estado del bote a LIBRE
        UPDATE botes SET estado = 'LIBRE' WHERE id_bote = NEW.id_bote;
        
        -- Generar Recibo automáticamente
        INSERT INTO recibos (id_alquiler) VALUES (NEW.id_alquiler);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tg_alquiler_finalizado
AFTER UPDATE ON alquileres
FOR EACH ROW EXECUTE FUNCTION fn_alquiler_finalizado();

-- Datos iniciales de prueba (Ajustados a la realidad del usuario)
INSERT INTO botes (nombre, tipo, estado) VALUES 
('Golondrina', 'Lancha Rápida', 'LIBRE'),
('Pato Feliz', 'Bote de Remos', 'LIBRE'),
('Tiburón I', 'Pedalo', 'LIBRE'),
('Tritón II', 'Yate Pequeño', 'MANTENIMIENTO');
