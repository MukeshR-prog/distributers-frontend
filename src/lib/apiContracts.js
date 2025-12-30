export function normalizeChannels(data) {
  if (!data) return [];
  const list = Array.isArray(data) ? data : (data.channels || []);
  return list.map(chan => ({
    id: chan._id || chan.id || '',
    name: chan.name || 'Unnamed Channel',
    type: chan.type || 'text',
    description: chan.description || ''
  }));
}

export function normalizeLearningProgress(data) {
  if (!data) return {
    totalStartedPaths: 0,
    completedModules: 0,
    totalTimeSpentHours: 0,
    activePaths: [],
    totalCourses: 0,
    activeCourses: 0,
    completedCourses: 0,
    totalCertifications: 0,
    learningScore: 0
  };
  
  const stats = data.stats || data.progress || data;
  return {
    totalStartedPaths: stats.totalStartedPaths || 0,
    completedModules: stats.completedModules || 0,
    totalTimeSpentHours: stats.totalTimeSpentHours || 0,
    activePaths: Array.isArray(stats.activePaths) ? stats.activePaths.map(p => ({
      id: p._id || p.id || '',
      name: p.name || p.title || 'Learning Path',
      completionPercentage: p.completionPercentage || 0
    })) : [],
    totalCourses: stats.totalCourses || 0,
    activeCourses: stats.activeCourses || 0,
    completedCourses: stats.completedCourses || 0,
    totalCertifications: stats.totalCertifications || 0,
    learningScore: stats.learningScore || 0
  };
}

export function normalizeCareerProfile(data) {
  if (!data) return {
    profile: {
      user: {},
      careerStats: {
        skillScore: 0,
        learningVelocity: 0,
        completedPathsCount: 0,
        activeStreak: 0,
        growthIndex: 0,
        careerLevel: "Associate Agent"
      }
    },
    snapshot: {
      readinessScore: 0,
      readinessLevel: "Emerging Talent",
      estimatedPromotionDate: null,
      completedRequirements: [],
      pendingRequirements: [],
      nextRole: "Professional Agent",
      weeklyImprovementPlan: [],
      recommendedCertifications: [],
      missingSkills: [],
      strengths: [],
      improvementAreas: [],
      leadershipGoals: []
    }
  };

  const profile = data.profile || {};
  const snapshot = data.snapshot || {};

  return {
    profile: {
      user: profile.user || {},
      careerStats: {
        skillScore: profile.careerStats?.skillScore || 0,
        learningVelocity: profile.careerStats?.learningVelocity || 0,
        completedPathsCount: profile.careerStats?.completedPathsCount || 0,
        activeStreak: profile.careerStats?.activeStreak || 0,
        growthIndex: profile.careerStats?.growthIndex || 0,
        careerLevel: profile.careerStats?.careerLevel || profile.careerStats?.currentTier || "Associate Agent"
      }
    },
    snapshot: {
      readinessScore: snapshot.readinessScore || 0,
      readinessLevel: snapshot.readinessLevel || "Emerging Talent",
      estimatedPromotionDate: snapshot.estimatedPromotionDate || null,
      completedRequirements: snapshot.completedRequirements || [],
      pendingRequirements: snapshot.pendingRequirements || [],
      nextRole: snapshot.nextRole || "Professional Agent",
      weeklyImprovementPlan: snapshot.weeklyImprovementPlan || [],
      recommendedCertifications: snapshot.recommendedCertifications || [],
      missingSkills: snapshot.missingSkills || [],
      strengths: snapshot.strengths || [],
      improvementAreas: snapshot.improvementAreas || [],
      leadershipGoals: snapshot.leadershipGoals || []
    }
  };
}

export function normalizeTalentOpportunities(data) {
  if (!data) return {
    opportunities: [],
    recommendations: [],
    applications: []
  };

  const opportunities = Array.isArray(data.opportunities) ? data.opportunities.map(opp => ({
    _id: opp._id || opp.id || '',
    title: opp.title || 'Untitled Opportunity',
    description: opp.description || '',
    category: opp.category || 'PROJECT',
    requiredSkills: opp.requiredSkills || [],
    minimumReadinessScore: opp.minimumReadinessScore || 0,
    rewardPoints: opp.rewardPoints || 0,
    status: opp.status || 'active',
    expiresAt: opp.expiresAt || null
  })) : [];

  const recommendations = Array.isArray(data.recommendations) ? data.recommendations.map(rec => ({
    opportunity: rec.opportunity ? {
      _id: rec.opportunity._id || rec.opportunity.id || '',
      title: rec.opportunity.title || 'Untitled Opportunity',
      description: rec.opportunity.description || '',
      category: rec.opportunity.category || 'PROJECT',
      requiredSkills: rec.opportunity.requiredSkills || [],
      minimumReadinessScore: rec.opportunity.minimumReadinessScore || 0,
      rewardPoints: rec.opportunity.rewardPoints || 0,
      status: rec.opportunity.status || 'active',
      expiresAt: rec.opportunity.expiresAt || null
    } : null,
    matchPercentage: rec.matchPercentage || 50,
    missingRequirements: rec.missingRequirements || []
  })).filter(rec => rec.opportunity !== null) : [];

  const applications = Array.isArray(data.applications) ? data.applications.map(app => ({
    _id: app._id || app.id || '',
    opportunityId: app.opportunityId ? (app.opportunityId._id || app.opportunityId.id || app.opportunityId) : '',
    status: app.status || 'pending',
    appliedAt: app.appliedAt || null
  })) : [];

  return {
    opportunities,
    recommendations,
    applications
  };
}
