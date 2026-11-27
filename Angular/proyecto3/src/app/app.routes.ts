import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Directivas } from './pages/directivas/directivas';
import { Comunicacion } from './pages/comunicacion/comunicacion';
import { Formularios } from './pages/formularios/formularios';
import { Servicios } from './pages/servicios/servicios';
import { HttpClient } from './pages/http-client/http-client';
import { Controlflow } from './pages/controlflow/controlflow';
import { Ejercicio1 } from './pages/controlflow/ejercicio1/ejercicio1';
import { Ejercicio2 } from './pages/controlflow/ejercicio2/ejercicio2';
import { Ejercicio3 } from './pages/controlflow/ejercicio3/ejercicio3';
import { Ejercicio1s } from './pages/signal/ejercicio1s/ejercicio1s';
import { Ejercicio2s } from './pages/signal/ejercicio2s/ejercicio2s';
import { Ejercicio3 as Ejercicio3s } from './pages/signal/ejercicio3/ejercicio3';
import { Control1 } from './pages/Controles/control1/control1';
import {Directiva1}from './pages/directiva/ejercicio1/directiva1';
import{Control2}from './pages/Controles/control2/control2';
import { Examen1ev } from './pages/Controles/examen1ev/examen1ev';
import { ListaAlumnos } from './pages/directiva/lista-alumnos/lista-alumnos';
import { Directiva2 } from './pages/directiva/ejercicio2/directiva2';
import { Directiva3 } from './pages/directiva/ejercicio3/directiva3';
import { Directiva4 } from './pages/directiva/ejercicio4/directiva4';
import { Directiva5 } from './pages/directiva/ejercicio5/directiva5';
import { Directiva6 } from './pages/directiva/ejercicio6/directiva6';
import { Directiva7 } from './pages/directiva/ejercicio7/directiva7';
import { Directiva8 } from './pages/directiva/ejercicio8/directiva8';
import { Directiva9 } from './pages/directiva/ejercicio9/directiva9';
import { Directiva10 } from './pages/directiva/ejercicio10/directiva10';
import { HttpEjercicio1 } from './pages/http-client/http-ejercicio1/http-ejercicio1';
import { HttpEjercicio2 } from './pages/http-client/http-ejercicio2/http-ejercicio2';
import { HttpEjercicio3 } from './pages/http-client/http-ejercicio3/http-ejercicio3';
import { HttpPractica } from './pages/http-client/http-practica/http-practica';
import { HttpEjercicio4 } from './pages/http-client/http-ejercicio4/http-ejercicio4';
import { HttpDetalle } from './pages/http-client/http-detalle/http-detalle';
import { HttpPracticaRanking } from './pages/http-client/http-practica-ranking/http-practica-ranking';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'inicio',
        pathMatch: 'full'
    },
    {
        path: 'inicio',
        component: Inicio
    },
    {
        path: 'ejercicio1',
        component: Ejercicio1
    },
    {
        path: 'ejercicio2',
        component: Ejercicio2
    },
    {
        path: 'ejercicio3',
        component: Ejercicio3
    },
    {
        path: 'ejercicio1s',
        component: Ejercicio1s
    },
    {
        path: 'ejercicio2s',
        component: Ejercicio2s
    },
    {
        path: 'ejercicio3s',
        component: Ejercicio3s
    },
    {
        path: 'control1',
        component: Control1
    },
    {
        path: 'control2',
        component: Control2
    },
    {
        path: 'examen1ev',
        component: Examen1ev
    },
    {
        path: 'directiva1',
        component: Directiva1
    },
    {
        path: 'directiva2',
        component: Directiva2
    },
    {
        path: 'directiva3',
        component: Directiva3
    },
    {
        path: 'directiva4',
        component: Directiva4
    },
    {
        path: 'directiva5',
        component: Directiva5
    },
    {
        path: 'directiva6',
        component: Directiva6
    },
    {
        path: 'directiva7',
        component: Directiva7
    },
    {
        path: 'directiva8',
        component: Directiva8
    },
    {
        path: 'directiva9',
        component: Directiva9
    },
    {
        path: 'directiva10',
        component: Directiva10
    },
    {
        path: 'lista-alumnos',
        component: ListaAlumnos
    },
    {
        path: 'directivas',
        component: Directivas
    },
    {
        path: 'comunicacion',
        component: Comunicacion
    },
    {
        path: 'formularios',
        component: Formularios
    },
    {
        path: 'servicios',
        component: Servicios
    },
    {
        path: 'http-client',
        component: HttpClient
    },
    {
        path: 'http-ejercicio1',
        component: HttpEjercicio1
    },
    {
        path: 'http-ejercicio2',
        component: HttpEjercicio2
    },
    {
        path: 'http-ejercicio3',
        component: HttpEjercicio3
    },
    {
        path: 'http-ejercicio4',
        component: HttpEjercicio4
    },
    {
        // :id es el parámetro de la url -> llega al input "id" de HttpDetalle
        path: 'http-ejercicio4/:id',
        component: HttpDetalle
    },
    {
        path: 'http-practica',
        component: HttpPractica
    },
    {
        path: 'http-practica-ranking',
        component: HttpPracticaRanking
    }
    
];