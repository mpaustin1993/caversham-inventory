-- Create schema
CREATE SCHEMA IF NOT EXISTS caversham;

-- Create update timestamp function
CREATE OR REPLACE FUNCTION public.update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create inventory table
CREATE TABLE IF NOT EXISTS caversham.inventory (
    id SERIAL PRIMARY KEY,
    item_name TEXT NOT NULL,
    category TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit TEXT NOT NULL,
    location TEXT NOT NULL,
    expiration_date TEXT NOT NULL,
    restock_threshold INTEGER NOT NULL,
    note TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT now()
);

-- Create trigger for automatic timestamp updates
CREATE OR REPLACE TRIGGER update_inventory_timestamp
    BEFORE UPDATE 
    ON caversham.inventory
    FOR EACH ROW
    EXECUTE FUNCTION public.update_timestamp();
