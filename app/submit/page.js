'use client'
import { useState } from 'react'

export default function SubmitPage() {
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        description: '',
        link: '',
        tags: ''
    })
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async(e) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            // 模拟验证码验证
            const captchaToken = 'test-token'

            const res = await fetch('/api/stalls', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    tags: formData.tags.split(',').map(tag => tag.trim()),
                    captchaToken
                })
            })

            if (res.ok) {
                const data = await res.json()
                setMessage(data.message)
                setFormData({
                    email: '',
                    name: '',
                    description: '',
                    link: '',
                    tags: ''
                })
            } else {
                const error = await res.json()
                setMessage(error.error)
            }
        } catch (error) {
            setMessage('提交失败，请稍后重试')
            console.error('Error submitting form:', error)
        } finally {
            setLoading(false)
        }
    }

    return ( <
        div className = "container mx-auto px-4 py-8" >
        <
        h1 className = "text-3xl font-bold mb-8 text-center" > 提交新摊位 < /h1>

        {
            message && ( <
                div className = "mb-6 p-4 rounded-lg bg-gray-100" > { message } <
                /div>
            )
        }

        <
        form onSubmit = { handleSubmit }
        className = "max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md" >
        <
        div className = "mb-4" >
        <
        label htmlFor = "email"
        className = "block text-gray-700 mb-2" > 邮箱 < /label> <
        input type = "email"
        id = "email"
        name = "email"
        value = { formData.email }
        onChange = { handleChange }
        required className = "w-full px-4 py-2 border rounded" /
        >
        <
        /div>

        <
        div className = "mb-4" >
        <
        label htmlFor = "name"
        className = "block text-gray-700 mb-2" > 摊位名称 < /label> <
        input type = "text"
        id = "name"
        name = "name"
        value = { formData.name }
        onChange = { handleChange }
        required className = "w-full px-4 py-2 border rounded" /
        >
        <
        /div>

        <
        div className = "mb-4" >
        <
        label htmlFor = "description"
        className = "block text-gray-700 mb-2" > 摊位介绍 < /label> <
        textarea id = "description"
        name = "description"
        value = { formData.description }
        onChange = { handleChange }
        required rows = { 4 }
        className = "w-full px-4 py-2 border rounded" >
        < /textarea> <
        /div>

        <
        div className = "mb-4" >
        <
        label htmlFor = "link"
        className = "block text-gray-700 mb-2" > 网站链接 < /label> <
        input type = "url"
        id = "link"
        name = "link"
        value = { formData.link }
        onChange = { handleChange }
        required className = "w-full px-4 py-2 border rounded" /
        >
        <
        /div>

        <
        div className = "mb-6" >
        <
        label htmlFor = "tags"
        className = "block text-gray-700 mb-2" > 标签（ 用逗号分隔） < /label> <
        input type = "text"
        id = "tags"
        name = "tags"
        value = { formData.tags }
        onChange = { handleChange }
        className = "w-full px-4 py-2 border rounded"
        placeholder = "例如：原创漫画,像素风" /
        >
        <
        /div>

        <
        button type = "submit"
        disabled = { loading }
        className = "w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors disabled:opacity-50" >
        { loading ? '提交中...' : '提交' } <
        /button> <
        /form> <
        /div>
    )
}