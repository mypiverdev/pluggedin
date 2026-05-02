import { getKnowledgeBaseStats } from '../app/agent/lib/knowledge-base'

process.env['INCLUDE_INSIGHTS_IN_KB'] = 'true'

const stats = getKnowledgeBaseStats()
console.log('word_count:', stats.word_count)
console.log('approx_token_count:', stats.approx_token_count)
console.log('fits_128k:', stats.approx_token_count < 100000 ? 'YES' : 'NO - investigate')
