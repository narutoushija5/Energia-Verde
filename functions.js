function calculateBiogas() {
    // Obtener valores del formulario
    const wasteType = document.getElementById('waste-type').value;
    const wasteAmount = parseFloat(document.getElementById('waste-amount').value);
    const methaneContent = parseFloat(document.getElementById('methane-content').value) / 100;
    const digesterEfficiency = parseFloat(document.getElementById('digester-efficiency').value) / 100;
    
    // Factores de producción según tipo de residuo (m³/kg VS)
    const biogasFactors = {
        'manure': 0.25,
        'food': 0.50
    };
    
    // Calcular producción de biogás
    const biogasProduction = wasteAmount * biogasFactors[wasteType] * digesterEfficiency;
    const methaneProduction = biogasProduction * methaneContent;
    
    // Calcular energía potencial (1 m³ CH₄ ≈ 10 kWh)
    const energyPotential = methaneProduction * 10;
    
    // Calcular reducción de CO₂ (1 m³ CH₄ ≈ 2 kg CO₂ equivalente)
    const co2Reduction = methaneProduction * 2;
    
    // Mostrar resultados
    document.getElementById('biogas-volume').textContent = 
        `Producción estimada de biogás: ${biogasProduction.toFixed(2)} m³/día (${methaneProduction.toFixed(2)} m³ de metano)`;
        
    document.getElementById('energy-potential').textContent = 
        `Energía potencial: ${energyPotential.toFixed(2)} kWh/día`;
        
    document.getElementById('co2-reduction').textContent = 
        `Reducción estimada de CO₂: ${co2Reduction.toFixed(2)} kg/día`;
        
    document.getElementById('result').style.display = 'block';
}