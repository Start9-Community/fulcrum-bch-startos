import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.1.4:1',
  releaseNotes: {
    en_US: `- New: the Electrum interface has an encrypted address, ssl://, beside the plain one, tcp://. The plain address and its port stay as they were.
- New: once a chain's index is complete, Fulcrum restarts once with a 512 MiB database cache if Database Memory is unset. Saved values stay unchanged; clear the field in Configure to use automatic sizing.
- New: Max Address History in Configure. An address with more than 125000 transactions shows an empty or partial history and balance. Raise the limit if you use one.
- Fix: other services on the server and wallets connected through Tor shared one limit of 12 connections, and Fulcrum refused every further one. The limit no longer applies to them.
- Change: the Sync Complete notification now comes for every chain, not only for the first one. After this update it also comes once for an index that was already complete.`,
    es_ES: `- Nuevo: la interfaz Electrum tiene una dirección cifrada, ssl://, junto a la dirección sin cifrar, tcp://. La dirección sin cifrar y su puerto siguen siendo los mismos.
- Nuevo: cuando el índice de una cadena está completo, Fulcrum se reinicia una vez con una caché de base de datos de 512 MiB si no se ha fijado la memoria de base de datos. Los valores guardados se conservan; deje el campo vacío en Configurar para usar el ajuste automático.
- Nuevo: Historial máximo por dirección en Configurar. Una dirección con más de 125000 transacciones muestra un historial y un saldo vacíos o parciales. Aumente el límite si usa una.
- Corrección: los demás servicios del servidor y las carteras conectadas por Tor compartían un único límite de 12 conexiones, y Fulcrum rechazaba todas las siguientes. El límite ya no se les aplica.
- Cambio: la notificación Sincronización completa llega ahora para cada cadena, no solo para la primera. Tras esta actualización llega también una vez para un índice que ya estaba completo.`,
    de_DE: `- Neu: Die Schnittstelle Electrum hat neben der unverschlüsselten Adresse, tcp://, eine verschlüsselte, ssl://. Die unverschlüsselte Adresse und ihr Port bleiben, wie sie waren.
- Neu: Sobald der Index einer Chain vollständig ist, startet Fulcrum einmal mit 512 MiB Datenbank-Cache neu, wenn der Datenbankspeicher nicht festgelegt ist. Gespeicherte Werte bleiben erhalten; lassen Sie das Feld unter Konfigurieren leer, um die Größe automatisch festzulegen.
- Neu: Maximaler Adressverlauf unter Konfigurieren. Eine Adresse mit mehr als 125000 Transaktionen zeigt einen leeren oder unvollständigen Verlauf und Kontostand. Erhöhen Sie die Grenze, wenn Sie eine solche nutzen.
- Korrektur: Über Tor verbundene Wallets und andere Dienste auf dem Server teilten sich eine Grenze von 12 Verbindungen, und Fulcrum lehnte jede weitere ab. Die Grenze gilt für sie nicht mehr.
- Änderung: Die Benachrichtigung Synchronisierung abgeschlossen kommt jetzt für jede Chain, nicht nur für die erste. Nach diesem Update kommt sie auch einmal für einen Index, der schon vollständig war.`,
    pl_PL: `- Nowość: interfejs Electrum ma obok nieszyfrowanego adresu, tcp://, także szyfrowany, ssl://. Nieszyfrowany adres i jego port pozostają bez zmian.
- Nowość: po ukończeniu indeksu łańcucha Fulcrum uruchamia się ponownie z 512 MiB pamięci podręcznej bazy danych, jeśli nie ustawiono pamięci bazy danych. Zapisane wartości pozostają bez zmian; aby wybrać ustawienie automatyczne, pozostaw pole puste w akcji Konfiguruj.
- Nowość: Maksymalna historia adresu w Konfiguruj. Adres z ponad 125000 transakcji pokazuje pustą lub niepełną historię i saldo. Zwiększ limit, jeśli używasz takiego adresu.
- Poprawka: inne usługi na serwerze i portfele połączone przez Tor dzieliły jeden limit 12 połączeń, a Fulcrum odrzucał każde kolejne. Limit już ich nie dotyczy.
- Zmiana: powiadomienie Synchronizacja zakończona pojawia się teraz dla każdego łańcucha, nie tylko dla pierwszego. Po tej aktualizacji pojawi się też raz dla indeksu, który był już ukończony.`,
    fr_FR: `- Nouveau : l’interface Electrum a une adresse chiffrée, ssl://, à côté de l’adresse non chiffrée, tcp://. L’adresse non chiffrée et son port restent les mêmes.
- Nouveau : une fois l’index d’une chaîne terminé, Fulcrum redémarre une fois avec un cache de base de données de 512 Mio si la mémoire de base de données n’est pas définie. Les valeurs enregistrées sont conservées ; laissez le champ vide dans Configurer pour utiliser le réglage automatique.
- Nouveau : Historique maximal par adresse dans Configurer. Une adresse de plus de 125000 transactions affiche un historique et un solde vides ou partiels. Augmentez la limite si vous en utilisez une.
- Correction : les autres services du serveur et les portefeuilles connectés par Tor partageaient une seule limite de 12 connexions, et Fulcrum refusait toutes les suivantes. La limite ne s’applique plus à eux.
- Changement : la notification Synchronisation terminée arrive désormais pour chaque chaîne, et non plus seulement pour la première. Après cette mise à jour, elle arrive aussi une fois pour un index déjà terminé.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
