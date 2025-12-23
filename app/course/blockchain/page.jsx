import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
import React from "react";
export default function BlockchainDappPage() {
  return (
    <>
    <Navbar />
    <div className="py-16 px-4">
      {/* Header */}
      <header className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold">Blockchain & DApp Development</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Build decentralized apps using Solidity, Web3.js, EVM, and smart contracts.
          Learn blockchain fundamentals and become a Web3 developer.
        </p>
      </header>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto mt-10">
        <img
          src="https://images.unsplash.com/photo-1640020366341-681b1a3e6458"
          className="w-full rounded-xl shadow"
          alt="Blockchain Development"
        />
      </div>

      {/* What You Will Learn */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">What You Will Learn</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Blockchain fundamentals & decentralization",
            "Ethereum Virtual Machine (EVM)",
            "Smart contract development using Solidity",
            "Web3.js & Ethers.js integration",
            "Decentralized Applications (DApps)",
            "Token development (ERC-20, ERC-721, ERC-1155)",
            "Smart contract security & auditing",
            "IPFS decentralized storage",
            "Metamask & wallet integrations",
            "Gas optimization techniques",
            "Hardhat & Truffle frameworks",
            "Building blockchain backends",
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
              title: "Module 1: Blockchain Basics",
              details:
                "Learn how blockchain works, consensus mechanisms, mining, hashing, transactions, and decentralization.",
            },
            {
              title: "Module 2: Ethereum & Smart Contracts",
              details:
                "Understand Ethereum, EVM, Solidity basics, data types, functions, modifiers, and events.",
            },
            {
              title: "Module 3: Advanced Solidity",
              details:
                "Inheritance, interfaces, error handling, libraries, ABI, and writing secure smart contracts.",
            },
            {
              title: "Module 4: DApp Development",
              details:
                "Build decentralized applications using React, Web3.js/Ethers.js, and integrate smart contracts.",
            },
            {
              title: "Module 5: Tokens & NFTs",
              details:
                "Create ERC-20 tokens, ERC-721 NFTs, marketplace systems, and deploy them on test networks.",
            },
            {
              title: "Module 6: Web3 Backend & Databases",
              details:
                "Use Node.js, Hardhat, IPFS, and TheGraph for indexing blockchain data.",
            },
            {
              title: "Module 7: Deployment & Security",
              details:
                "Deploy apps on Ethereum, Polygon, BSC, and learn best practices to avoid smart contract exploits.",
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
            "ERC-20 Cryptocurrency Token",
            "ERC-721 NFT Collection + Minting Website",
            "Decentralized Voting System",
            "Web3 Login Authentication with Metamask",
            "Smart Contract based Crowdfunding Platform",
            "Decentralized File Storage using IPFS",
            "NFT Marketplace with Bidding & Royalties",
            "Decentralized Social Media App",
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

      {/* Career Opportunities */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-3xl font-bold mb-6">Career Opportunities</h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Web3 Developer",
            "Blockchain Developer",
            "Smart Contract Engineer",
            "Solidity Developer",
            "Crypto dApp Developer",
            "Blockchain Consultant",
            "Smart Contract Auditor",
            "NFT Developer",
          ].map((career, i) => (
            <li
              key={i}
              className="p-4 border rounded-lg shadow-sm hover:shadow duration-200"
            >
              ✓ {career}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto text-center mt-20">
        <h2 className="text-3xl font-bold">Start Your Web3 Journey</h2>
        <p className="text-gray-600 mt-3">
          Become a blockchain developer and build the decentralized future.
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
