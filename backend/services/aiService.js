/**
 * AI Service
 * Mock AI module for disaster prediction and resource estimation
 * In production, this would integrate with real ML models
 */
class AIService {
  /**
   * Predict risk level and resource needs for a region
   * Uses rule-based logic as a placeholder for actual AI/ML model
   */
  static predictRisk(regionData) {
    const { 
      population = 0, 
      disasterType = 'Other', 
      pastDisasters = 0,
      weatherSeverity = 'moderate' // mock weather data
    } = regionData;

    let riskScore = 0;
    let riskLevel = 'Low';

    // Rule 1: Population factor
    if (population > 100000) riskScore += 30;
    else if (population > 50000) riskScore += 20;
    else if (population > 10000) riskScore += 10;

    // Rule 2: Disaster type severity
    const disasterSeverity = {
      'Flood': 25,
      'Earthquake': 30,
      'Cyclone': 28,
      'Landslide': 20,
      'Drought': 15,
      'Other': 10
    };
    riskScore += disasterSeverity[disasterType] || 10;

    // Rule 3: Historical disasters
    riskScore += Math.min(pastDisasters * 5, 20);

    // Rule 4: Weather severity
    const weatherScore = {
      'low': 5,
      'moderate': 15,
      'high': 25,
      'severe': 35
    };
    riskScore += weatherScore[weatherSeverity] || 15;

    // Determine risk level
    if (riskScore >= 70) riskLevel = 'Critical';
    else if (riskScore >= 50) riskLevel = 'High';
    else if (riskScore >= 30) riskLevel = 'Medium';
    else riskLevel = 'Low';

    // Calculate predicted needs based on population and risk
    const baseMultiplier = riskLevel === 'Critical' ? 0.8 : 
                          riskLevel === 'High' ? 0.6 : 
                          riskLevel === 'Medium' ? 0.4 : 0.2;

    const predictedNeeds = {
      foodKits: Math.ceil(population * baseMultiplier * 0.3),
      waterBottles: Math.ceil(population * baseMultiplier * 0.5),
      medicineKits: Math.ceil(population * baseMultiplier * 0.2),
      shelterKits: Math.ceil(population * baseMultiplier * 0.25)
    };

    return {
      riskLevel,
      riskScore,
      predictedNeeds,
      confidence: this.calculateConfidence(regionData),
      recommendations: this.generateRecommendations(riskLevel, disasterType)
    };
  }

  /**
   * Calculate confidence score for prediction
   */
  static calculateConfidence(regionData) {
    // Mock confidence calculation
    // In real scenario, this would be based on data quality and model accuracy
    let confidence = 70;
    
    if (regionData.population) confidence += 10;
    if (regionData.pastDisasters !== undefined) confidence += 10;
    if (regionData.weatherSeverity) confidence += 10;

    return Math.min(confidence, 95);
  }

  /**
   * Generate recommendations based on risk assessment
   */
  static generateRecommendations(riskLevel, disasterType) {
    const recommendations = [];

    if (riskLevel === 'Critical' || riskLevel === 'High') {
      recommendations.push('Immediate evacuation may be required');
      recommendations.push('Deploy emergency response teams');
      recommendations.push('Establish emergency shelters');
    }

    if (disasterType === 'Flood') {
      recommendations.push('Ensure water purification supplies');
      recommendations.push('Stock waterproof shelter materials');
    } else if (disasterType === 'Earthquake') {
      recommendations.push('Prepare medical trauma kits');
      recommendations.push('Arrange structural safety equipment');
    } else if (disasterType === 'Cyclone') {
      recommendations.push('Secure temporary housing materials');
      recommendations.push('Stock emergency food supplies');
    }

    recommendations.push('Maintain real-time communication channels');
    recommendations.push('Coordinate with local authorities');

    return recommendations;
  }

  /**
   * Analyze multiple regions and prioritize based on risk
   */
  static prioritizeRegions(regions) {
    const analyzed = regions.map(region => {
      const prediction = this.predictRisk({
        population: region.population,
        disasterType: region.disasterType,
        pastDisasters: 0 // Could be fetched from historical data
      });

      return {
        ...region,
        ...prediction
      };
    });

    // Sort by risk score (highest first)
    return analyzed.sort((a, b) => b.riskScore - a.riskScore);
  }
}

module.exports = AIService;
