import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type EngagementType = {
    #web;
    #api;
    #mobile;
    #ai_llm;
    #redTeam;
  };

  type Urgency = {
    #critical;
    #high;
    #medium;
    #low;
  };

  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    company : Text;
    engagementType : EngagementType;
    urgency : Urgency;
    message : Text;
  };

  module ContactSubmission {
    public func compare(c0 : ContactSubmission, c1 : ContactSubmission) : Order.Order {
      Nat.compare(c0.id, c1.id);
    };
  };

  type Severity = {
    #critical;
    #high;
    #medium;
    #low;
  };

  type IntelligenceItem = {
    id : Nat;
    title : Text;
    description : Text;
    severity : Severity;
    date : Text;
    source : Text;
    tags : [Text];
  };

  type VulnerabilityCategory = {
    #sqli;
    #xss;
    #jwt;
    #ssrf;
    #cloud;
    #ai;
  };

  type LearningItem = {
    id : Nat;
    category : VulnerabilityCategory;
    title : Text;
    technicalDefinition : Text;
    attackFlow : [Text];
    secureCodeExample : Text;
    vulnerableCodeExample : Text;
  };

  type PaginatedResult<T> = {
    items : [T];
    total : Nat;
    page : Nat;
    pageSize : Nat;
  };

  var nextSubmissionId = 1;
  var nextIntelligenceId = 1;
  var nextLearningId = 1;

  let submissions = Map.empty<Nat, ContactSubmission>();
  let intelligenceFeed = Map.empty<Nat, IntelligenceItem>();
  let learningHub = Map.empty<Nat, LearningItem>();

  func incrementSubmissionId() : Nat {
    let currentId = nextSubmissionId;
    nextSubmissionId += 1;
    currentId;
  };

  func incrementIntelligenceId() : Nat {
    let currentId = nextIntelligenceId;
    nextIntelligenceId += 1;
    currentId;
  };

  func incrementLearningId() : Nat {
    let currentId = nextLearningId;
    nextLearningId += 1;
    currentId;
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, company : Text, engagementType : EngagementType, urgency : Urgency, message : Text) : async Nat {
    let id = incrementSubmissionId();
    let submission : ContactSubmission = {
      id;
      name;
      email;
      company;
      engagementType;
      urgency;
      message;
    };
    submissions.add(id, submission);
    id;
  };

  public query ({ caller }) func getIntelligenceFeed(page : Nat, pageSize : Nat) : async PaginatedResult<IntelligenceItem> {
    let total = intelligenceFeed.size();
    let start = page * pageSize;
    let end = Nat.min(start + pageSize, total);

    if (start >= total) {
      { items = []; total; page; pageSize };
    } else {
      {
        items = intelligenceFeed.values().toArray().sliceToArray(start, end);
        total;
        page;
        pageSize;
      };
    };
  };

  public query ({ caller }) func getIntelligenceBySeverity(severity : Severity, page : Nat, pageSize : Nat) : async PaginatedResult<IntelligenceItem> {
    let allItems = intelligenceFeed.values().toArray();
    let filteredItems = allItems.filter(
      func(item) {
        item.severity == severity;
      }
    );
    let total = filteredItems.size();
    let start = page * pageSize;
    let end = Nat.min(start + pageSize, total);

    if (start >= total) {
      { items = []; total; page; pageSize };
    } else {
      {
        items = filteredItems.sliceToArray(start, end);
        total;
        page;
        pageSize;
      };
    };
  };

  public query ({ caller }) func getLearningHub(page : Nat, pageSize : Nat) : async PaginatedResult<LearningItem> {
    let total = learningHub.size();
    let start = page * pageSize;
    let end = Nat.min(start + pageSize, total);

    if (start >= total) {
      { items = []; total; page; pageSize };
    } else {
      {
        items = learningHub.values().toArray().sliceToArray(start, end);
        total;
        page;
        pageSize;
      };
    };
  };

  public query ({ caller }) func getLearningByCategory(category : VulnerabilityCategory, page : Nat, pageSize : Nat) : async PaginatedResult<LearningItem> {
    let allItems = learningHub.values().toArray();
    let filteredItems = allItems.filter(
      func(item) {
        item.category == category;
      }
    );
    let total = filteredItems.size();
    let start = page * pageSize;
    let end = Nat.min(start + pageSize, total);

    if (start >= total) {
      { items = []; total; page; pageSize };
    } else {
      {
        items = filteredItems.sliceToArray(start, end);
        total;
        page;
        pageSize;
      };
    };
  };

  public query ({ caller }) func getContactSubmissions() : async [ContactSubmission] {
    submissions.values().toArray().sort();
  };

  func seedData() {
    let intel1 : IntelligenceItem = {
      id = incrementIntelligenceId();
      title = "CVE-2024-12345: SQL Injection in Web App";
      description = "Critical SQLi vulnerability allowing remote code execution.";
      severity = #critical;
      date = "2024-06-13";
      source = "NIST";
      tags = ["SQLi", "RCE", "Web"];
    };

    let intel2 : IntelligenceItem = {
      id = incrementIntelligenceId();
      title = "Research: JWT Token Misuse";
      description = "Analysis of common JWT implementation flaws.";
      severity = #high;
      date = "2024-06-10";
      source = "RakshaPath Labs";
      tags = ["JWT", "Auth", "API"];
    };

    intelligenceFeed.add(intel1.id, intel1);
    intelligenceFeed.add(intel2.id, intel2);

    let learning1 : LearningItem = {
      id = incrementLearningId();
      category = #sqli;
      title = "SQL Injection";
      technicalDefinition = "SQLi occurs when user input is unsafely concatenated with SQL queries.";
      attackFlow = ["Identify input points", "Manipulate queries", "Extract data"];
      secureCodeExample = "Use parameterized queries.";
      vulnerableCodeExample = "Don't concatenate user input directly.";
    };

    let learning2 : LearningItem = {
      id = incrementLearningId();
      category = #jwt;
      title = "JWT Misuse";
      technicalDefinition = "Common JWT issues include weak signing algorithms and missing verification.";
      attackFlow = ["Steal token", "Forge token", "Access protected resources"];
      secureCodeExample = "Verify tokens properly.";
      vulnerableCodeExample = "Avoid using 'none' algorithm.";
    };

    learningHub.add(learning1.id, learning1);
    learningHub.add(learning2.id, learning2);
  };

  seedData();
};
