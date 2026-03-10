export interface AnalysisResult {
  hemoglobinLevel: string;
  status: 'Normal' | 'Mild Anemia' | 'Severe Anemia';
  confidence: string;
  analysis: string;
  recommendation: string;
  imageUrl: string;
}
