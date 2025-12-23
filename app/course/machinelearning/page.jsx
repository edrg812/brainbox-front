import React from "react";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";

export default function MachineLearningPage() {
  return (
    <>
    <Navbar />
    <div className="py-16 px-4">
      {/* Header */}
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">Machine Learning</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Learn Machine Learning from basics to advanced—Python, data processing,
          model building, deep learning, and real-world AI applications.
        </p>
      </header>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto mt-10">
        <img
          src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a"
          className="w-full rounded-xl shadow"
          alt="Machine Learning"
        />
      </div>

      {/* What You Will Learn */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">What You Will Learn</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Python for Data Science",
            "NumPy, Pandas & Data Cleaning",
            "Data Visualization (Matplotlib, Seaborn)",
            "Machine Learning Algorithms (Supervised & Unsupervised)",
            "Model Training, Testing & Optimization",
            "Deep Learning with TensorFlow / PyTorch",
            "Natural Language Processing (NLP)",
            "Real-world ML project deployment",
          ].map((item, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm hover:shadow duration-200"
            >
              ✓ {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Course Modules */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Course Modules</h2>

        <div className="space-y-6">
          {[
            {
              title: "Module 1: Python Basics",
              details:
                "Learn variables, loops, functions, OOP, and Python essentials for ML.",
            },
            {
              title: "Module 2: Data Processing",
              details:
                "Work with CSVs, large datasets, cleaning, transformation, and feature engineering.",
            },
            {
              title: "Module 3: Learning Algorithms",
              details:
                "Linear Regression, Logistic Regression, KNN, SVM, Decision Trees, and Clustering.",
            },
            {
              title: "Module 4: Deep Learning",
              details:
                "Build neural networks with TensorFlow/PyTorch, CNN, RNN, and training pipelines.",
            },
            {
              title: "Module 5: NLP",
              details:
                "Text processing, sentiment analysis, tokenization, embeddings, and LSTM.",
            },
            {
              title: "Module 6: ML Deployment",
              details:
                "Deploy ML models with Flask/FastAPI, and integrate into real apps.",
            },
          ].map((m, i) => (
            <div
              key={i}
              className="p-6 border rounded-lg shadow-sm hover:shadow-md duration-200"
            >
              <h3 className="text-xl font-semibold">{m.title}</h3>
              <p className="text-gray-600 mt-2">{m.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Projects You Will Build</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "House price prediction model",
            "Spam email classifier",
            "Fake news detection",
            "Image classification using CNN",
            "Chatbot with NLP",
            "Recommendation system",
          ].map((project, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm hover:shadow duration-200"
            >
              • {project}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto text-center mt-20">
        <h2 className="text-3xl font-bold">Start Learning Machine Learning</h2>
        <p className="text-gray-600 mt-3">
          Enroll now and begin your journey into Artificial Intelligence & ML.
        </p>
        <button className="mt-6 px-8 py-3 bg-blue-600 text-white text-lg rounded">
          <a href="/enroll">Enroll Now</a>
        </button>
      </section>
    </div>
    <Footer />
    </>
  );
}
