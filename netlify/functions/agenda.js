// netlify/functions/agenda.js

exports.handler = async (event, context) => {
  try {
    // Identifiants provenant des variables d'environnement Netlify
    const username = process.env.AGENDA_USER;
    const password = process.env.AGENDA_PASS;

    if (!username || !password) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Identifiants manquants dans les variables d'environnement." }),
      };
    }

    // URL externe (définie dans variables d'environnement aussi si tu veux)
    const targetUrl = process.env.AGENDA_URL;

    if (!targetUrl) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Aucune URL cible définie." }),
      };
    }

    // Requête de session
    const loginResponse = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
    });

    if (!loginResponse.ok) {
      return {
        statusCode: loginResponse.status,
        body: JSON.stringify({ error: "Accès refusé." }),
      };
    }

    const html = await loginResponse.text();

    return {
      statusCode: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
      body: html,
    };

  } catch (error) {
    console.error("Erreur agenda.js :", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Erreur interne du serveur." }),
    };
  }
};


