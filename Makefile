.PHONY: help setup demo verify clean dev build

help:
	@echo "Home Studio App - Makefile Commands"
	@echo "===================================="
	@echo "setup   - Install all dependencies"
	@echo "demo    - Run home studio demos"
	@echo "verify  - Verify setup"
	@echo "dev     - Start development server"
	@echo "build   - Build production app"
	@echo "clean   - Clean generated files"

setup:
	@echo "Setting up Home Studio App environment..."
	pip install -r requirements.txt
	npm install
	@echo "✓ Setup complete!"

demo:
	@echo "Home Studio App features:"
	@echo "  - Multi-track recording"
	@echo "  - Audio effects processing"
	@echo "  - MIDI support"
	@echo "  - Project management"

verify:
	@echo "Verifying Home Studio App setup..."
	@python3 -c "import librosa; print(f'librosa: {librosa.__version__}')"
	@python3 -c "import soundfile; print('soundfile: OK')"
	@node --version
	@echo "✓ Verification complete!"

dev:
	@echo "Starting development server..."
	npm run dev

build:
	@echo "Building Home Studio App..."
	npm run build

clean:
	@echo "Cleaning Home Studio App..."
	find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
	find . -type f -name "*.pyc" -delete
	rm -rf .next/ node_modules/ dist/
	@echo "✓ Cleanup complete!"
