'use client';

import { useState } from 'react';

// Mock user data for UI display
const mockUser = {
  email: 'user@example.com',
  id: '1'
};

// Mock subscription data for UI display
const mockSubscriptionData = {
  status: 'active',
  isTrialSubscription: false,
  cancelAtPeriodEnd: false,
  currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
  monthlyPrice: 25,
  isUCStudent: false,
  hasManagedAccess: false,
  managedOrganization: null,
  downsellAccepted: false
};

export default function ProfilePage() {
  const [loading] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  
  // New state for settings toggle
  const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
  
  // New state for cancellation flow
  const [showCancellationModal, setShowCancellationModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [jobStatus, setJobStatus] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [hasImmigrationLawyer, setHasImmigrationLawyer] = useState<boolean | null>(null);
  const [visaType, setVisaType] = useState('');

  const handleSignOut = async () => {
    setIsSigningOut(true);
    // Simulate sign out delay
    setTimeout(() => {
      console.log('User signed out');
      setIsSigningOut(false);
    }, 1000);
  };

  const handleClose = () => {
    console.log('Navigate to jobs');
  };

  const handleCancelSubscription = () => {
    setShowCancellationModal(true);
    setCurrentStep(1);
    setJobStatus(null);
  };

  const handleJobStatusResponse = (hasFoundJob: boolean) => {
    if (hasFoundJob) {
      setJobStatus('found'); // "Yes" selected
    } else {
      setJobStatus('not-found'); // "No" selected
    }
    setCurrentStep(2); // Both go to Step 2
  };

  const handleNextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCloseModal = () => {
    setShowCancellationModal(false);
    setCurrentStep(1);
    setJobStatus(null);
    setFeedbackText('');
    setHasImmigrationLawyer(null);
    setVisaType('');
  };

  const renderProgressBar = () => {
    // Since case 1 is the initial screen (no step), we need to adjust the step numbers
    const actualStep = currentStep > 1 ? currentStep - 1 : 1;
    return (
      <div className="flex items-center space-x-2">
        <div className="flex space-x-1">
          <div className={`w-8 h-2 rounded-full ${actualStep >= 1 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
          <div className={`w-8 h-2 rounded-full ${actualStep >= 2 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
          <div className={`w-8 h-2 rounded-full ${actualStep >= 3 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
          <div className={`w-8 h-2 rounded-full ${actualStep >= 4 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
        </div>
        <span className="text-sm font-medium text-gray-700">Step {actualStep} of 4</span>
      </div>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="flex flex-col lg:flex-row">
            {/* Left Section - Text and Buttons */}
            <div className="flex-1 p-6 lg:p-8 flex flex-col justify-center">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900">Hey mate,</h3>
                  <p className="text-lg text-gray-700">Quick one before you go.</p>
                  <h4 className="text-2xl font-bold italic text-gray-900">Have you found a job yet?</h4>
                </div>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  Whatever your answer, we just want to help you take the next step.<br />
                  With visa support, or by hearing how we can do better.
                </p>

                <div className="space-y-3 pt-4">
                  <button
                    onClick={() => handleJobStatusResponse(true)}
                    className="w-full px-6 py-3 bg-[#8952fc] text-white font-medium rounded-lg hover:bg-[#7b40fc] transition-colors text-left"
                  >
                    Yes, I've found a job
                  </button>
                  <button
                    onClick={() => handleJobStatusResponse(false)}
                    className="w-full px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors text-left"
                  >
                    Not yet - I'm still looking
                  </button>
                </div>
              </div>
            </div>

            {/* Right Section - Image */}
            <div className="flex-1 bg-gray-100 lg:bg-transparent">
              <div className="h-64 lg:h-full bg-cover bg-center bg-no-repeat rounded-b-lg lg:rounded-none" 
                   style={{
                     backgroundImage: 'url("https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
                   }}>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="flex flex-col lg:flex-row min-h-screen lg:min-h-screen">
            {/* Left Section - Step 1 Content */}
            <div className="flex-1 p-3 sm:p-4 lg:p-6 flex flex-col justify-start py-6">
              <div className="w-full max-w-full lg:max-w-2xl mx-auto space-y-4 sm:space-y-5">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                    Congrats on the new role! 🎉
                  </h3>
                </div>
                
                <div className="space-y-4 sm:space-y-5">
                  {/* Question 1: Did you find this job with MigrateMate? */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-800">
                      Did you find this job with MigrateMate?*
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                      <button
                        onClick={() => setJobStatus('found')}
                        className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg border-2 font-medium text-sm transition-all duration-200 shadow-sm hover:shadow-md ${
                          jobStatus === 'found' 
                            ? 'bg-blue-50 border-blue-300 text-blue-800 shadow-md' 
                            : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => setJobStatus('not-found')}
                        className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg border-2 font-medium text-sm transition-all duration-200 shadow-sm hover:shadow-md ${
                          jobStatus === 'not-found' 
                            ? 'bg-blue-50 border-blue-300 text-blue-800 shadow-md' 
                            : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>

                  {/* Question 2: How many roles did you apply for through Migrate Mate? */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-800">
                      How many roles did you <span className="underline decoration-2 underline-offset-2">apply</span> for through Migrate Mate?*
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        0
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        1 - 5
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        6 - 20
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        20+
                      </button>
                    </div>
                  </div>

                  {/* Question 3: How many companies did you email directly? */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-800">
                      How many companies did you <span className="underline decoration-2 underline-offset-2">email</span> directly?*
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        0
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        1 - 5
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        6 - 20
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        20+
                      </button>
                    </div>
                  </div>

                  {/* Question 4: How many different companies did you interview with? */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-800">
                      How many different companies did you <span className="underline decoration-2 underline-offset-2">interview</span> with?*
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        0
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        1 - 2
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        3 - 5
                      </button>
                      <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                        5+
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 pt-3">
                  <button
                    onClick={handleNextStep}
                    className="w-full px-6 sm:px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:from-blue-600 hover:to-blue-700 transform hover:-translate-y-0.5"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>

            {/* Right Section - Image */}
            <div className="flex-1 bg-gray-100 lg:bg-transparent order-first lg:order-last">
              <div className="h-40 sm:h-48 lg:h-full bg-cover bg-center bg-no-repeat rounded-t-lg lg:rounded-t-none lg:rounded-last shadow-inner" 
                   style={{
                     backgroundImage: 'url("https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
                   }}>
              </div>
            </div>
          </div>
        );

      case 3:
        if (jobStatus === 'not-found') {
          // Step 2: When user selected "No" - Show feedback form
          return (
            <div className="flex flex-col lg:flex-row min-h-screen lg:min-h-screen">
              {/* Left Section - Step 2 Content */}
              <div className="flex-1 p-3 sm:p-4 lg:p-6 flex flex-col justify-start py-6">
                <div className="w-full max-w-full lg:max-w-2xl mx-auto space-y-4 sm:space-y-5">
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                      What's one thing you wish we could've helped you with?
                    </h3>
                    <p className="text-sm text-gray-600">
                      We're always looking to improve, your thoughts can help us make Migrate Mate more useful for others.*
                    </p>
                  </div>
                  
                  <div className="space-y-4 sm:space-y-5">
                    {/* Text Input Area */}
                    <div className="space-y-2">
                      <textarea
                        placeholder="Share your thoughts here..."
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        className={`w-full h-32 sm:h-40 px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 resize-none ${
                          feedbackText.length >= 25 
                            ? 'border-green-300 focus:border-green-500 focus:ring-green-500' 
                            : 'border-gray-200'
                        }`}
                        rows={6}
                      />
                      <div className="flex justify-end">
                        <span className={`text-xs ${
                          feedbackText.length >= 25 
                            ? 'text-green-600 font-medium' 
                            : 'text-gray-500'
                        }`}>
                          Min 25 characters ({feedbackText.length}/25)
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 pt-3">
                    <button
                      onClick={handleNextStep}
                      className={`w-full px-6 sm:px-8 py-3 font-medium text-sm rounded-lg transition-all duration-200 ${
                        feedbackText.length >= 25
                          ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-blue-700 transform hover:-translate-y-0.5'
                          : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      }`}
                      disabled={feedbackText.length < 25}
                    >
                      Continue
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Section - Image */}
              <div className="flex-1 bg-gray-100 lg:bg-transparent order-first lg:order-last">
                <div className="h-40 sm:h-48 lg:h-full bg-cover bg-center bg-no-repeat rounded-t-lg lg:rounded-t-none lg:rounded-l-none shadow-inner" 
                     style={{
                       backgroundImage: 'url("https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
                     }}>
                </div>
              </div>
            </div>
          );
        } else {
          // Step 2: When user selected "Yes" - Show improvement questions
          return (
            <div className="flex flex-col lg:flex-row min-h-screen lg:min-h-screen">
              {/* Left Section - Step 2 Content */}
              <div className="flex-1 p-3 sm:p-4 lg:p-6 flex flex-col justify-start py-6">
                <div className="w-full max-w-full lg:max-w-2xl mx-auto space-y-4 sm:space-y-5">
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                      We understand finding a job can be challenging.
                    </h3>
                  </div>
                  
                  <div className="space-y-4 sm:space-y-5">
                    {/* Question 1: What challenges did you face? */}
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-800">
                        What challenges did you face in your job search?*
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          Limited job opportunities
                        </button>
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          Resume not getting noticed
                        </button>
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          Interview preparation
                        </button>
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          Other
                        </button>
                      </div>
                    </div>

                    {/* Question 2: How can we improve our service? */}
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-800">
                        How can we improve our service to better help job seekers?*
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          More job postings
                        </button>
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          Better matching algorithm
                        </button>
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          Career coaching
                        </button>
                        <button className="w-full px-2 sm:px-3 py-2.5 sm:py-3 rounded-lg border-2 border-gray-200 bg-white text-gray-700 font-medium text-xs hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md">
                          Networking events
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 pt-3">
                    <button
                      onClick={handleNextStep}
                      className="w-full px-6 sm:px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:from-blue-600 hover:to-blue-700 transform hover:-translate-y-0.5"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Section - Image */}
              <div className="flex-1 bg-gray-100 lg:bg-transparent order-first lg:order-last">
                <div className="h-40 sm:h-48 lg:h-full bg-cover bg-center bg-no-repeat rounded-t-lg lg:rounded-t-none lg:rounded-l-none shadow-inner" 
                     style={{
                       backgroundImage: 'url("https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
                     }}>
                </div>
              </div>
            </div>
          );
        }
        break;

      case 4:
        // Step 3: Visa Assistance Screen
        return (
          <div className="flex flex-col lg:flex-row min-h-screen lg:min-h-screen">
            {/* Left Section - Step 3 Content */}
            <div className="flex-1 p-3 sm:p-4 lg:p-6 flex flex-col justify-start py-6">
              <div className="w-full max-w-full lg:max-w-2xl mx-auto space-y-4 sm:space-y-5">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                    You landed the job! That's what we live for.
                  </h3>
                  <p className="text-lg text-gray-700 italic font-semibold">
                    Even if it wasn't through Migrate Mate, let us help get your visa sorted.
                  </p>
                </div>
                
                <div className="space-y-4 sm:space-y-5">
                  {/* Question 1: Immigration Lawyer */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-800">
                      Is your company providing an immigration lawyer to help with your visa?
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="immigrationLawyer"
                          value="yes"
                          checked={hasImmigrationLawyer === true}
                          onChange={() => setHasImmigrationLawyer(true)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                        />
                        <span className="text-sm font-medium text-gray-700">Yes</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="immigrationLawyer"
                          value="no"
                          checked={hasImmigrationLawyer === false}
                          onChange={() => setHasImmigrationLawyer(false)}
                          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                        />
                        <span className="text-sm font-medium text-gray-700">No</span>
                      </label>
                    </div>
                  </div>

                  {/* Show visa question only when immigration lawyer option is selected */}
                  {hasImmigrationLawyer !== null && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-800">
                        {hasImmigrationLawyer 
                          ? "What visa will you be applying for?*"
                          : "We can connect you with one of our trusted partners. Which visa would you like to apply for?*"
                        }
                      </p>
                      <input
                        type="text"
                        placeholder="Enter visa type..."
                        value={visaType}
                        onChange={(e) => setVisaType(e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                      />
                    </div>
                  )}
                </div>
                
                {/* Show Complete cancellation button only when both immigration lawyer option and visa type are provided */}
                {hasImmigrationLawyer !== null && visaType.trim().length > 0 && (
                  <div className="space-y-2 pt-3">
                    <button
                      onClick={handleNextStep}
                      className="w-full px-6 sm:px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:from-blue-600 hover:to-blue-700 transform hover:-translate-y-0.5"
                    >
                      Complete cancellation
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Section - Image */}
            <div className="flex-1 bg-gray-100 lg:bg-transparent order-first lg:order-last">
              <div className="h-40 sm:h-48 lg:h-full bg-cover bg-center bg-no-repeat rounded-t-lg lg:rounded-t-none lg:rounded-l-none shadow-inner" 
                   style={{
                     backgroundImage: 'url("https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
                   }}>
              </div>
            </div>
          </div>
        );

      case 5:
        // Final Completion Screen
        return (
          <div className="flex flex-col lg:flex-row min-h-screen lg:min-h-screen">
            {/* Left Section - Completion Content */}
            <div className="flex-1 p-3 sm:p-4 lg:p-6 flex flex-col justify-start py-6">
              <div className="w-full max-w-full lg:max-w-2xl mx-auto space-y-4 sm:space-y-5">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
                    All done, your cancellation's been processed.
                  </h3>
                  <p className="text-sm text-gray-600">
                    We're stoked to hear you've landed a job and sorted your visa. Big congrats from the team. 🙌
                  </p>
                </div>
                
                <div className="space-y-2 pt-3">
                  <button
                    onClick={handleCloseModal}
                    className="w-full px-6 sm:px-8 py-3 bg-[#8952fc] text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:bg-[#7b40fc] transform hover:-translate-y-0.5"
                  >
                    Finish
                  </button>
                </div>
              </div>
            </div>

            {/* Right Section - Image */}
            <div className="flex-1 bg-gray-100 lg:bg-transparent order-first lg:order-last">
              <div className="h-40 sm:h-48 lg:h-full bg-cover bg-center bg-no-repeat rounded-t-lg lg:rounded-t-none lg:rounded-l-none shadow-inner" 
                   style={{
                     backgroundImage: 'url("https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
                   }}>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow rounded-lg overflow-hidden">
            {/* Header skeleton */}
            <div className="px-6 py-8 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50">
              <div className="flex items-center justify-between">
                <div className="h-8 w-40 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
                <div className="flex space-x-3">
                  <div className="h-10 w-32 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse"></div>
                  <div className="h-10 w-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-md animate-pulse"></div>
                </div>
              </div>
            </div>
            
            {/* Profile Info skeleton */}
            <div className="px-6 py-6 border-b border-gray-200">
              <div className="h-6 w-56 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-4 animate-pulse"></div>
              <div className="space-y-6">
                <div>
                  <div className="h-4 w-20 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-2 animate-pulse"></div>
                  <div className="h-5 w-48 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
                </div>
                <div>
                  <div className="h-4 w-36 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-2 animate-pulse"></div>
                  <div className="h-5 w-20 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
                </div>
                <div>
                  <div className="h-4 w-48 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-2 animate-pulse"></div>
                  <div className="h-5 w-32 bg-gradient-to-r from-gray-200 to-gray-300 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
            
            {/* Support skeleton */}
            <div className="px-6 py-6 border-b border-gray-200">
              <div className="h-6 w-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-4 animate-pulse"></div>
              <div className="h-12 w-full bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse"></div>
            </div>
            
            {/* Subscription Management skeleton */}
            <div className="px-6 py-6">
              <div className="h-6 w-56 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-4 animate-pulse"></div>
              <div className="space-y-4">
                <div className="h-12 w-full bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse"></div>
                <div className="h-12 w-full bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse delay-75"></div>
                <div className="h-12 w-full bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg animate-pulse delay-150"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {/* Header */}
          <div className="px-6 py-8 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-900">
                <span className="sm:hidden">Profile</span>
                <span className="hidden sm:inline">My Profile</span>
              </h1>
              <div className="flex space-x-3">
                <button
                  onClick={handleClose}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#8952fc] rounded-lg hover:bg-[#7b40fc] transition-colors"
                  aria-label="Back to jobs"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span className="sm:hidden">Jobs</span>
                  <span className="hidden sm:inline">Back to jobs</span>
                </button>
                <button
                  onClick={handleSignOut}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
                  disabled={isSigningOut}
                >
                  {isSigningOut ? 'Signing out...' : 'Sign out'}
                </button>
              </div>
            </div>
          </div>
          
          {/* Profile Info */}
          <div className="px-6 py-6 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Account Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="mt-1 text-md text-gray-900">{mockUser.email}</p>
              </div>
              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-gray-900">Subscription status</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {mockSubscriptionData.status === 'active' && !mockSubscriptionData.isTrialSubscription && !mockSubscriptionData.cancelAtPeriodEnd && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-green-50 text-green-700 border border-green-200">
                        Active
                      </span>
                    )}
                  </div>
                </div>

                {mockSubscriptionData.status === 'active' && !mockSubscriptionData.isTrialSubscription && !mockSubscriptionData.cancelAtPeriodEnd && (
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-gray-900">Next payment</p>
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                      {mockSubscriptionData.currentPeriodEnd && new Date(mockSubscriptionData.currentPeriodEnd).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Support Button */}
          <div className="px-6 py-6 border-b border-gray-200">
            <button
              onClick={() => {
                console.log('Support contact clicked');
              }}
              title="Send email to support"
              className="inline-flex items-center justify-center w-full px-4 py-3 bg-[#8952fc] text-white rounded-lg hover:bg-[#7b40fc] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">Contact support</span>
            </button>
          </div>

          {/* Settings Toggle Button */}
          <div className="px-6 py-6">
            <button
              onClick={() => {
                setShowAdvancedSettings(!showAdvancedSettings);
                console.log('Settings toggled:', !showAdvancedSettings);
              }}
              className="inline-flex items-center justify-center w-full px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-medium">Manage Subscription</span>
              <svg 
                className={`w-4 h-4 ml-2 transition-transform duration-200 ${showAdvancedSettings ? 'rotate-180' : ''}`}
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Collapsible Settings Content */}
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${showAdvancedSettings ? 'max-h-[800px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div>
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        console.log('Update card clicked');
                      }}
                      className="inline-flex items-center justify-center w-full px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <span className="text-sm font-medium">Update payment method</span>
                    </button>
                    <button
                      onClick={() => {
                        console.log('Invoice history clicked');
                      }}
                      className="inline-flex items-center justify-center w-full px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span className="text-sm font-medium">View billing history</span>
                    </button>
                    <button
                      onClick={handleCancelSubscription}
                      className="inline-flex items-center justify-center w-full px-4 py-3 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all duration-200 shadow-sm group"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span className="text-sm font-medium">Cancel Migrate Mate</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Cancellation Modal */}
      {showCancellationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            {/* Modal Header with Progress */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                {currentStep > 1 && (
                  <button
                    onClick={handlePreviousStep}
                    className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="text-sm font-medium">Back</span>
                  </button>
                )}
                <h2 className="text-xl font-semibold text-gray-900">Subscription Cancellation</h2>
              </div>
              
              <div className="flex items-center space-x-4">
                {currentStep > 1 && renderProgressBar()}
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            {renderStepContent()}
          </div>
        </div>
      )}
    </div>
  );
}