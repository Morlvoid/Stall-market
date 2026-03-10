'use client'
import { useEffect, useState } from 'react'

export default function Home() {
    const [stalls, setStalls] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStalls = async () => {
            try {
                const res = await fetch('/api/stalls')
                if (res.ok) {
                    const data = await res.json()
                    setStalls(data)
                }
            } catch (error) {
                console.error('Error fetching stalls:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchStalls()
    }, [])

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-center">创意摊位展示</h1>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stalls.map((stall) => (
                        <div key={stall.id} className="bg-white rounded-lg shadow-md p-6">
                            <h2 className="text-xl font-semibold mb-2">{stall.name}</h2>
                            <p className="text-gray-600 mb-4">{stall.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {stall.tags?.map((tag, index) => (
                                    <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <a
                                href={stall.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                            >
                                访问链接
                            </a>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-8 text-center">
                <a
                    href="/submit"
                    className="inline-block bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
                >
                    提交新摊位
                </a>
            </div>
        </div>
    )
}