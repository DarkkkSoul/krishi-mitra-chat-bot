import React from 'react'
import { useNavigate } from 'react-router-dom'

function Hero() {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
            {/* Navigation */}
            <nav className="flex items-center justify-between py-6 max-w-7xl mx-auto px-8">
                <span className="text-2xl font-bold text-gray-800">KrishiMitra</span>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg" onClick={() => navigate('/chatbot')}>
                    Start Chatting
                </button>
            </nav>

            {/* Hero Section */}
            <div className="max-w-4xl mx-auto px-8 py-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-9">
                        <h1 className="text-5xl lg:text-5xl font-bold text-gray-800">
                            Your
                            <span className="block text-green-600">Agricultural</span>
                            <span className="block">Expert</span>
                            <span className="block text-green-600">Anytime, Anywhere</span>
                        </h1>

                        <p className="text-md text-gray-600 leading-relaxed max-w-lg">
                            Get instant answers to all your farming questions. From crop selection to pest control, irrigation to soil health - KrishiMitra is your 24/7 agricultural companion powered by AI.
                        </p>

                        <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg" onClick={() => navigate('/chatbot')}>
                            Ask Your Question
                        </button>
                    </div>

                    {/* Right Image */}
                    <div className="relative">
                        <div className="rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                                alt="Farmer using mobile technology for agriculture"
                                className="w-full h-96 object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* What You Can Ask Section */}
            <div className="bg-white py-16">
                <div className="max-w-4xl mx-auto px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">What Can You Ask?</h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            KrishiMitra is your comprehensive agricultural knowledge base. Ask anything about farming, and get expert guidance instantly.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                        {/* Category 1 */}
                        <div className="bg-green-50 rounded-xl p-6 border border-green-200 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">🌾</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Crop Management</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Best crops for your region</li>
                                <li>• Planting and harvesting times</li>
                                <li>• Crop rotation strategies</li>
                                <li>• Yield optimization tips</li>
                            </ul>
                        </div>

                        {/* Category 2 */}
                        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">🐛</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Pest & Disease Control</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Identify pest problems</li>
                                <li>• Organic pest solutions</li>
                                <li>• Disease prevention</li>
                                <li>• Integrated pest management</li>
                            </ul>
                        </div>

                        {/* Category 3 */}
                        <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200 hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-3xl">💧</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Soil & Water</h3>
                            <ul className="space-y-2 text-gray-600">
                                <li>• Soil health improvement</li>
                                <li>• Irrigation scheduling</li>
                                <li>• Fertilizer recommendations</li>
                                <li>• Water conservation</li>
                            </ul>
                        </div>
                    </div>

                    {/* Example Questions */}
                    <div className="bg-gradient-to-r from-green-100 to-green-50 rounded-2xl p-8 border border-green-200">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Popular Questions</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                                <p className="text-gray-700">"What is the best time to plant rice in monsoon season?"</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                                <p className="text-gray-700">"How do I control aphids on my tomato plants organically?"</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                                <p className="text-gray-700">"What are the signs of nitrogen deficiency in crops?"</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                                <p className="text-gray-700">"How much water does wheat need during different growth stages?"</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <p className="text-lg text-gray-600 mb-6">
                            From seed to harvest - get expert answers to all your agricultural questions in real-time.
                        </p>
                        <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 shadow-lg" onClick={() => navigate('/chatbot')}>
                            Start Asking Questions
                        </button>
                    </div>
                </div>
            </div>
            {/* Footer */}
            <footer className="bg-green-600 text-white py-4">
                <div className="max-w-4xl mx-auto px-8 flex flex-row justify-between items-center">
                    <div className="text-2xl font-bold">
                        KrishiMitra
                    </div>
                    <p className="text-green-200">&copy; 2025. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}

export default Hero