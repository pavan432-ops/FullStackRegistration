
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// GET API - Test backend
app.get('/', (req, res) => {
    res.send('Registration Backend is Running!');
});

// GET API - Fetch all registrations with addresses
app.get('/api/register', (req, res) => {

    const sql = `
        SELECT
            r.id,
            r.name,
            r.email,
            r.phone,
            a.address,
            r.created_at
        FROM registrations r
        INNER JOIN registration_addresses a
        ON r.id = a.registration_id
        ORDER BY r.id DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error('Fetch Error:', err);

            return res.status(500).json({
                message: 'Unable to fetch registrations'
            });
        }

        console.log('Complete Registration Data:');
        console.table(results);

        res.status(200).json(results);

    });

});

// POST API - Create registration in both tables
app.post('/api/register', (req, res) => {

    const { name, email, phone, address } = req.body;

    if (!name || !email || !phone || !address) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    db.getConnection((err, connection) => {

        if (err) {
            console.error('Connection Error:', err);

            return res.status(500).json({
                message: 'Database connection failed'
            });
        }

        connection.beginTransaction((transactionErr) => {

            if (transactionErr) {
                connection.release();

                return res.status(500).json({
                    message: 'Unable to start transaction'
                });
            }

            const registrationSql = `
                INSERT INTO registrations (name, email, phone)
                VALUES (?, ?, ?)
            `;

            connection.query(
                registrationSql,
                [name, email, phone],
                (insertErr, result) => {

                    if (insertErr) {
                        return connection.rollback(() => {
                            connection.release();

                            console.error('Registration Error:', insertErr);

                            res.status(500).json({
                                message: 'Registration failed'
                            });
                        });
                    }

                    const registrationId = result.insertId;

                    const addressSql = `
                        INSERT INTO registration_addresses
                        (registration_id, address)
                        VALUES (?, ?)
                    `;

                    connection.query(
                        addressSql,
                        [registrationId, address],
                        (addressErr) => {

                            if (addressErr) {
                                return connection.rollback(() => {
                                    connection.release();

                                    console.error('Address Error:', addressErr);

                                    res.status(500).json({
                                        message: 'Address saving failed'
                                    });
                                });
                            }

                            connection.commit((commitErr) => {

                                if (commitErr) {
                                    return connection.rollback(() => {
                                        connection.release();

                                        res.status(500).json({
                                            message: 'Unable to save registration'
                                        });
                                    });
                                }

                                connection.release();

                                console.log(
                                    'New Registration Saved. ID:',
                                    registrationId
                                );

                                res.status(201).json({
                                    message: 'Registration saved successfully!',
                                    registrationId: registrationId
                                });

                            });

                        }
                    );

                }
            );

        });

    });

});

// PUT API - Update registration in both tables
app.put('/api/register/:id', (req, res) => {

    const { id } = req.params;
    const { name, email, phone, address } = req.body;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            message: 'Invalid registration ID'
        });
    }

    if (!name || !email || !phone || !address) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    db.getConnection((err, connection) => {

        if (err) {
            return res.status(500).json({
                message: 'Database connection failed'
            });
        }

        connection.beginTransaction((transactionErr) => {

            if (transactionErr) {
                connection.release();

                return res.status(500).json({
                    message: 'Unable to start transaction'
                });
            }

            const updateRegistrationSql = `
                UPDATE registrations
                SET name = ?, email = ?, phone = ?
                WHERE id = ?
            `;

            connection.query(
                updateRegistrationSql,
                [name, email, phone, id],
                (updateErr, result) => {

                    if (updateErr) {
                        return connection.rollback(() => {
                            connection.release();

                            res.status(500).json({
                                message: 'Unable to update registration'
                            });
                        });
                    }

                    if (result.affectedRows === 0) {
                        return connection.rollback(() => {
                            connection.release();

                            res.status(404).json({
                                message: 'Registration not found'
                            });
                        });
                    }

                    const updateAddressSql = `
                        UPDATE registration_addresses
                        SET address = ?
                        WHERE registration_id = ?
                    `;

                    connection.query(
                        updateAddressSql,
                        [address, id],
                        (addressErr, addressResult) => {

                            if (addressErr || addressResult.affectedRows === 0) {
                                return connection.rollback(() => {
                                    connection.release();

                                    res.status(500).json({
                                        message: 'Unable to update address'
                                    });
                                });
                            }

                            connection.commit((commitErr) => {

                                if (commitErr) {
                                    return connection.rollback(() => {
                                        connection.release();

                                        res.status(500).json({
                                            message: 'Unable to save updates'
                                        });
                                    });
                                }

                                connection.release();

                                res.status(200).json({
                                    message: 'Registration updated successfully!',
                                    registrationId: Number(id)
                                });

                            });

                        }
                    );

                }
            );

        });

    });

});

// DELETE API - Delete registration
// Related address is deleted automatically by ON DELETE CASCADE
app.delete('/api/register/:id', (req, res) => {

    const { id } = req.params;

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            message: 'Invalid registration ID'
        });
    }

    const sql = 'DELETE FROM registrations WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.error('Delete Error:', err);

            return res.status(500).json({
                message: 'Unable to delete registration'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Registration not found'
            });
        }

        console.log('Registration Deleted. ID:', id);

        res.status(200).json({
            message: 'Registration deleted successfully!',
            registrationId: Number(id)
        });

    });

});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
