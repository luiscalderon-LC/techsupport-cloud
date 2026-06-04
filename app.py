from flask import Flask, render_template, request, redirect, url_for
from database import mysql, init_db

app = Flask(__name__)
init_db(app)
@app.route('/')
def inicio():
    return render_template('index.html')

@app.route('/nosotros')
def nosotros():
    return render_template('nosotros.html')

@app.route('/servicios')
def servicios():
    return render_template('servicios.html')

@app.route('/contacto', methods=['GET', 'POST'])
def contacto():
    if request.method == 'POST':
        nombre = request.form['nombre']
        correo = request.form['correo']
        telefono = request.form['telefono']
        servicio = request.form['servicio']
        mensaje = request.form['mensaje']

        cursor = mysql.connection.cursor()
        cursor.execute("""
            INSERT INTO clientes(nombre, correo, telefono, servicio, mensaje)
            VALUES (%s, %s, %s, %s, %s)
        """, (nombre, correo, telefono, servicio, mensaje))

        mysql.connection.commit()
        cursor.close()

        return redirect(url_for('contacto'))

    return render_template('contacto.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)