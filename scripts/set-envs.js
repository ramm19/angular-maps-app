

const { writeFileSync, mkdirSync } = require( 'fs' );

require('dotenv').config();

const targetPath = './src/environments/environment.ts';
const targetPathDev = './src/environments/environment.development.ts';

const googleMapsKey = process.env['GOOGLE_MAPS_KEY'];

if (!googleMapsKey) {
    throw new Error('GOOGLE_MAPS_KEY is not set');
}

const envFileContent = `

export const environment = {
    googleMapsKey: "${googleMapsKey}"
};
`;


mkdirSync('./src/environments', { recursive: true });
writeFileSync(targetPath, envFileContent)
writeFileSync(targetPathDev, envFileContent)
