<?php

use Kirby\Reflection\Attributes\Prop;

trait WhenHelp
{
	#[Prop]
	protected bool|null $whenhelp = null;

	public function whenhelp(): bool|null
	{
		return $this->whenhelp;
	}
}