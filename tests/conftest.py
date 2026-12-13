"""Configuration pytest commune."""

import os

import pytest

# Tests qui pilotent un vrai bash/zsh ou un PTY : Unix uniquement.
collect_ignore = ["test_e2e_shell.py", "test_pty_shell.py"] if os.name == "nt" else []


@pytest.fixture(autouse=True)
def _isolate_user_environment(tmp_path_factory, monkeypatch):
    """Les tests ne dépendent ni du terminal, ni de la config, ni de l'historique de qui les lance.

    Sans cela, lancer pytest depuis un terminal où le hook ezShell est actif (EZSH_SESSION,
    dossier d'état) ou avec un raccourci personnalisé dans ~/.ezshell/config.json fait échouer
    des tests qui passent en CI. Un test qui a besoin d'une autre valeur la redéfinit lui-même.
    """
    sandbox = tmp_path_factory.mktemp("user-env")
    for var in ("EZSH_SESSION", "HISTFILE", "EZSHELL_CONFIG_PATH"):
        monkeypatch.delenv(var, raising=False)
    monkeypatch.setenv("EZSH_STATE_DIR", str(sandbox / "state"))
    monkeypatch.setenv("XDG_CONFIG_HOME", str(sandbox / "config"))
