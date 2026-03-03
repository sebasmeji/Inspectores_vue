<script setup>
import { useRouter } from "vue-router";
const router = useRouter()
</script>

<template>
  <div class="formulario">
    <h6>ESPUMAS PLASTICAS S.A.S</h6>
    <h6>REPORTE DE SOLICITUD DE VISITA</h6>

    <section class="datos">
      <div class="grid">
        <h4>INFORMACION DE CLIENTE</h4>
        <label>Número de Identificación:</label><input type="number" />
        <label>Nombre Completo:</label><input type="text" />
        <label>Teléfono:</label><input type="number" />
        <label>Ciudad:</label><input type="text" />
        <label>Trazabilidad:</label><input type="number" />
        <label>Producto:</label><input type="text" />
        <label>Medida:</label><input type="number" />
        <label>Sala:</label><input type="number" />
      </div>
      <label>Comentario del cliente:</label>
      <textarea cols="40" rows="8"></textarea>
    </section>
    <section class="fechas">
      <div>
        <label>Fecha Visita:</label><input type="date" />
      </div><br>
      <div>
        <label>Fecha de Atención:</label><input type="date" />
      </div>
    </section>

    <h4>CAUSA DE LA SOLICITUD Y ESTADO DEL PRODUCTO</h4>
    <section class="bloque">
      <h5>1. ESTADO DE HIGIENE DEL PRODUCTO</h5>
      <div class="col2">
        <label><input type="checkbox" />Limpio</label>
        <label><input type="checkbox" />Sucio</label>
        <label><input type="checkbox" />Muy sucio</label>
        <label><input type="checkbox" />Derrame de líquidos corporales</label>
        <label><input type="checkbox" />Derrame de otros liquidos</label>
        <label><input type="checkbox" />Colchon con protector</label>
      </div>
    </section>


    <section class="bloque">
      <h5>2. ESTADO DEL ESPACIO EN QUE SE ENCUENTRA EL PRODUCTO</h5>
      <div class="col2">
        <label><input type="checkbox" />Cama</label>
        <label><input type="checkbox" />Somier COMODISMOS</label>
        <label><input type="checkbox" />Cartones, plasticos o papales debajo del colchon</label>
        <label><input type="checkbox" />Cama nivelada</label>
        <label><input type="checkbox" />Piso nivelado</label>
        <label><input type="checkbox" />Tamaño de la cama acorde a medidas del colchon</label>
        <label><input type="checkbox" />Colcon con el empaque original (COMODISMOS)</label>
        <label><input type="checkbox" />Humedad en paredes, techo o Piso</label>
      </div>

    </section>

    <section class="bloque">
      <h5>3. UNIFORMIDAD DE LA SUPERFICIE</h5>
      <div class="col2">
        <label><input type="checkbox" />Uniforme</label>
        <label><input type="checkbox" />Huella corporal</label>
        <label><input type="checkbox" />Hundimiento que sobrepasa el 10%</label>
        <label><input type="checkbox" />Hundimiento en laterales</label>
      </div>
    </section>

    <section class="bloque">
      <h5>4. FORRO</h5>
      <div class="col2">
        <label><input type="checkbox" />Forro roto</label>
        <label><input type="checkbox" />Forro con hiladilla suelta</label>
        <label><input type="checkbox" />Forro ambombado, suelto o corrido</label>
        <label><input type="checkbox" />Forro con hilos sueltos</label>
        <label><input type="checkbox" />Forro con mal de tierra</label>
        <label><input type="checkbox" />Forro con manchas u oxidacion</label>
        <label><input type="checkbox" />Forro con pega</label>
      </div>
    </section>

    <section class="bloque">
      <h5>5. RUIDO</h5>
      <div class="col2">
        <label><input type="checkbox" />Causado por tensores</label>
        <label><input type="checkbox" />Grapas desajustadas</label>
        <label><input type="checkbox" />Materiles aislantes (espuma traqueadora)</label>
        <label><input type="checkbox" />Rose de colchon con material, laterales o piecero de la cama</label>
        <label><input type="checkbox" />Desajuste de la cama</label>
        <label><input type="checkbox" />Causado por el tendido de tablas</label>
        <label><input type="checkbox" />Causado por la parrilla deformada (Torcida)</label>
      </div>
    </section>

    <section class="bloque">
      <h5>6. PARRILLA</h5>
      <label><input type="checkbox" />Espiral salido</label>
      <label><input type="checkbox" />Marco torcido</label>
      <label><input type="checkbox" />Resortes deformados</label>
      <label><input type="checkbox" />Tensores torcidos, reventados o malos</label>
    </section>

    <section class="bloque">
      <h5>7. MEDIDA</h5>
      <div class="col2">
        <label><input type="checkbox" />Medidas exactas</label>
        <label><input type="checkbox" />Medida más corta de lo solicitado</label>
        <label><input type="checkbox" />Medida más larga de lo solicitado</label>
        <label><input type="checkbox" />Medida con margen de tolerancia permitido</label>
        <label><input type="checkbox" />Medida compra incial</label>
        <label><input type="checkbox" />Medida real que requiere</label>
      </div>
    </section>

    <section class="bloque">
      <h5>8. SIMETRÍA EN EL COLCHÓN</h5>
      <div class="col2">
        <label><input type="checkbox" />Simetría entre cuerpo y pillow</label>
        <label><input type="checkbox" />Simetría en la marquilla</label>
        <label><input type="checkbox" />Simetría en agarraderas</label>
      </div>
    </section>

    <section class="bloque">
      <h5>9. OLOR</h5>
      <div class="col2">
        <label><input type="checkbox" />Olor característico</label>
        <label><input type="checkbox" />Olor externo a los materiales</label>
        <label><input type="checkbox" />Olor fuerte de materiales</label>
      </div>
    </section>

    <section class="observaciones">
      <div>
        <h5>OBSERVACIONES:</h5>
        <textarea cols="40" rows="9" placeholder="Estado del producto, condiciones en la que se encuentra"></textarea>
      </div>
      <div>
        <h5>ILUSTRACIÓN:</h5>
        <textarea cols="40" rows="9" placeholder="Dibujo de como se encuntra el prodcuto"></textarea>
      </div>
    </section>

    <section class="firmas">
      <div><label>FIRMA CLIENTE</label></div>
      <div><label>FIRMA ASESOR</label></div>
      <div><label>FIRMA AUTORIZACIÓN DATOS</label></div>
    </section>

    <section class="autorizacion">
      <p><strong>AUTORIZACIÓN DE TRATAMIENTO DE DATOS PERSONALES:</strong><br />
        De acuerdo con la Ley Estatutaria 1581 de 2012 de proteccion de datos y con el decreto...
      </p>
    </section><br>

    <button @click="router.push('/Toma_medida')">TOMAS DE MEDIDA</button>

  </div>
</template>



<style scoped>
.formulario {
  font-family: Arial, sans-serif;
  background: white;
  color: black;
  padding: 100px;
  width: 900px;
  margin: auto;
}

h6,
h4 {
  text-align: center;
  margin: 10px;
}

.grid {
  display: right;
  grid-template-columns: 4fr 2fr;

}

textarea,
input {

  padding: 3px;
  font-family: Arial, sans-serif;
  width: 100%;

}

.col2 {
  display: grid;
  grid-template-columns: 100pxrepeat(4, 80px);
  align-items: center;
  gap: 1px;
}

.bloque {
  margin-top: 10px;
  border-top: 1px solid #000;
  padding-top: 5px;
}

.observaciones {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.observaciones .cuadro {
  border: 1px solid #000;
  width: 300px;
  height: 100px;
}

.firmas {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;
}

.autorizacion {
  font-size: 12px;
  margin-top: 20px;
  text-align: justify;
}
</style>
