-- Mobosen database schema (MySQL 8)

DROP DATABASE IF EXISTS mobosen;
CREATE DATABASE mobosen CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mobosen;

-- 1. users ------------------------------------------------------------
CREATE TABLE users (
  user_id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name        VARCHAR(100)  NOT NULL,
  email            VARCHAR(190)  NOT NULL,
  password_hash    VARCHAR(255)  NOT NULL,              -- bcrypt hash, never the real password
  role             ENUM('ADMIN','CUSTOMER') NOT NULL DEFAULT 'CUSTOMER',
  reset_token_hash CHAR(64)      NULL,                  -- for "forgot password"
  reset_expires    DATETIME      NULL,
  created_at       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

-- 2. brands -----------------------------------------------------------
CREATE TABLE brands (
  brand_id    INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(60)  NOT NULL,
  description VARCHAR(255) NULL,
  PRIMARY KEY (brand_id),
  UNIQUE KEY uq_brands_name (name)
) ENGINE=InnoDB;

-- 3. products ---------------------------------------------------------
CREATE TABLE products (
  product_id  INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  brand_id    INT UNSIGNED  NOT NULL,
  user_id     INT UNSIGNED  NULL,                       -- the admin who added it
  name        VARCHAR(120)  NOT NULL,
  description TEXT          NULL,
  base_price  DECIMAL(10,2) NOT NULL,
  rom_type    VARCHAR(40)   NULL,                       -- e.g. 'China ROM', 'Global ROM'
  is_active   TINYINT(1)    NOT NULL DEFAULT 1,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (product_id),
  KEY ix_products_brand (brand_id),
  CONSTRAINT fk_products_brand FOREIGN KEY (brand_id) REFERENCES brands (brand_id),
  CONSTRAINT fk_products_user  FOREIGN KEY (user_id)  REFERENCES users (user_id) ON DELETE SET NULL,
  CONSTRAINT ck_products_price CHECK (base_price >= 0)
) ENGINE=InnoDB;

-- 4. product_variants (one row per colour / RAM / storage option) -----
CREATE TABLE product_variants (
  variant_id   INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  product_id   INT UNSIGNED  NOT NULL,
  color        VARCHAR(40)   NOT NULL,
  ram_gb       SMALLINT UNSIGNED NOT NULL,
  storage_gb   SMALLINT UNSIGNED NOT NULL,
  price        DECIMAL(10,2) NOT NULL,
  stock_qty    INT UNSIGNED  NOT NULL DEFAULT 0,
  image_path   VARCHAR(255)  NULL,                      -- file path, e.g. uploads/products/abc.jpg
  is_main      TINYINT(1)    NOT NULL DEFAULT 0,
  sort_order   SMALLINT      NOT NULL DEFAULT 0,
  PRIMARY KEY (variant_id),
  UNIQUE KEY uq_variant_combo (product_id, color, ram_gb, storage_gb),
  CONSTRAINT fk_variants_product FOREIGN KEY (product_id) REFERENCES products (product_id) ON DELETE CASCADE,
  CONSTRAINT ck_variants_price CHECK (price >= 0)
) ENGINE=InnoDB;

-- 5. orders_payments (order + payment merged, as in the final ERD) ----
CREATE TABLE orders_payments (
  order_id        INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  order_number    VARCHAR(30)   NOT NULL,
  user_id         INT UNSIGNED  NULL,                   -- NULL = guest checkout
  customer_name   VARCHAR(100)  NOT NULL,
  customer_email  VARCHAR(190)  NOT NULL,
  customer_phone  VARCHAR(30)   NULL,
  address         VARCHAR(255)  NOT NULL,
  apartment       VARCHAR(100)  NULL,
  city            VARCHAR(80)   NOT NULL,
  region          VARCHAR(80)   NOT NULL,
  postal_code     VARCHAR(20)   NOT NULL,
  country         VARCHAR(60)   NOT NULL DEFAULT 'Philippines',
  subtotal        DECIMAL(10,2) NOT NULL,
  shipping_fee    DECIMAL(10,2) NOT NULL DEFAULT 0,
  total           DECIMAL(10,2) NOT NULL,
  order_status    ENUM('Pending','Paid','Shipped','Delivered','Cancelled') NOT NULL DEFAULT 'Pending',
  payment_method  ENUM('cod','ewallet','bank') NOT NULL,
  payment_status  ENUM('Unpaid','For Verification','Paid','Rejected') NOT NULL DEFAULT 'Unpaid',
  proof_file_path VARCHAR(255)  NULL,                   -- uploaded payment screenshot
  paid_at         DATETIME      NULL,
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (order_id),
  UNIQUE KEY uq_order_number (order_number),
  KEY ix_orders_user (user_id),
  KEY ix_orders_status (order_status),
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users (user_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 6. order_items ------------------------------------------------------
CREATE TABLE order_items (
  order_item_id INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  order_id      INT UNSIGNED  NOT NULL,
  variant_id    INT UNSIGNED  NOT NULL,
  quantity      INT UNSIGNED  NOT NULL,
  unit_price    DECIMAL(10,2) NOT NULL,                 -- price at the time of purchase
  PRIMARY KEY (order_item_id),
  KEY ix_items_order (order_id),
  CONSTRAINT fk_items_order   FOREIGN KEY (order_id)   REFERENCES orders_payments (order_id) ON DELETE CASCADE,
  CONSTRAINT fk_items_variant FOREIGN KEY (variant_id) REFERENCES product_variants (variant_id),
  CONSTRAINT ck_items_qty CHECK (quantity > 0)
) ENGINE=InnoDB;

-- Starter data --------------------------------------------------------
INSERT INTO brands (name, description) VALUES
  ('Xiaomi',  'Flagship phones with HyperOS'),
  ('Redmi',   'Value phones from Xiaomi'),
  ('POCO',    'Performance-focused phones'),
  ('OnePlus', 'Fast, clean software'),
  ('Realme',  'Budget to mid-range phones'),
  ('Honor',   'Design-led phones');