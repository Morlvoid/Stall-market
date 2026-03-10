import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL',
  process.env.SUPABASE_SERVICE_KEY || 'YOUR_SUPABASE_SERVICE_KEY'
)

// 模拟验证码验证函数
const verifyCaptcha = async (token) => {
  // 实际项目中应该调用reCAPTCHA或hCaptcha的验证API
  return true
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('stalls')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500
      })
    }
    
    return new Response(JSON.stringify(data), {
      status: 200
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500
    })
  }
}

export async function POST(request) {
  try {
    // 1. 验证Captcha
    const body = await request.json()
    const { captchaToken } = body
    const isValid = await verifyCaptcha(captchaToken)
    if (!isValid) {
      return new Response(JSON.stringify({ error: 'Captcha 验证失败' }), {
        status: 400
      })
    }

    // 2. 基础数据校验
    const { email, name, description, link, tags } = body
    if (!email || !name || !description || !link) {
      return new Response(JSON.stringify({ error: '缺少必填字段' }), {
        status: 400
      })
    }

    // 3. 存入Supabase（is_published默认为false）
    const { data, error } = await supabase
      .from('stalls')
      .insert([{ email, name, description, link, tags: tags || [] }])
      .select()
    
    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500
      })
    }

    return new Response(JSON.stringify({ message: '投稿成功，待审核', data }), {
      status: 201
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500
    })
  }
}

export async function PUT(request) {
  try {
    const body = await request.json()
    const { id, is_published } = body

    if (!id) {
      return new Response(JSON.stringify({ error: '缺少摊位ID' }), {
        status: 400
      })
    }

    const { data, error } = await supabase
      .from('stalls')
      .update({ 
        is_published, 
        reviewed_at: is_published ? new Date().toISOString() : null 
      })
      .eq('id', id)
      .select()
    
    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500
      })
    }

    return new Response(JSON.stringify({ message: '摊位状态更新成功', data }), {
      status: 200
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500
    })
  }
}