-- Bai 2: Window Functions

-- Cau 43: Xep hang nhan vien theo doanh so nam 2026

WITH employee_totals AS (
    SELECT
        employee_id,
        SUM(amount) AS total_sales
    FROM employee_sales
    WHERE sales_date >= '2026-01-01'
      AND sales_date < '2027-01-01'
    GROUP BY employee_id
)
SELECT
    employee_id,
    total_sales,
    ROW_NUMBER() OVER (
        ORDER BY total_sales DESC, employee_id
    ) AS row_number,
    RANK() OVER (
        ORDER BY total_sales DESC
    ) AS rank,
    DENSE_RANK() OVER (
        ORDER BY total_sales DESC
    ) AS dense_rank
FROM employee_totals
ORDER BY total_sales DESC, employee_id;


-- Cau 44: Tinh tang truong doanh so tung nhan vien

WITH monthly_sales AS (
    SELECT
        employee_id,
        DATE_TRUNC('month', sales_date)::DATE AS sales_month,
        SUM(amount) AS total_sales
    FROM employee_sales
    GROUP BY employee_id,
             DATE_TRUNC('month', sales_date)
),
sales_comparison AS (
    SELECT
        employee_id,
        sales_month,
        total_sales,
        LAG(total_sales) OVER (
            PARTITION BY employee_id
            ORDER BY sales_month
        ) AS previous_sales,
        LAG(sales_month) OVER (
            PARTITION BY employee_id
            ORDER BY sales_month
        ) AS previous_month
    FROM monthly_sales
)
SELECT
    employee_id,
    sales_month,
    total_sales,
    CASE
        WHEN previous_month = sales_month - INTERVAL '1 month'
        THEN previous_sales
    END AS previous_sales,
    CASE
        WHEN previous_month = sales_month - INTERVAL '1 month'
        THEN ROUND(
            (total_sales - previous_sales) * 100.0
            / NULLIF(previous_sales, 0), 2
        )
    END AS growth_rate
FROM sales_comparison
ORDER BY employee_id, sales_month;